"""ANATOMIA anatomical metadata service.

Run from the `backend/` directory:

    python -m venv .venv
    .venv/Scripts/python -m pip install -r requirements.txt   (Windows)
    .venv/Scripts/python -m uvicorn main:app --reload --port 8010

Endpoints serve the same records the frontend reads from TypeScript, seeded from
`data/anatomy.json`. The desktop app does not require this service; it is the
optional local metadata API described in the architecture.
"""

from __future__ import annotations

from typing import Any, Iterable

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from database import (
    connect,
    fetch_relations,
    fetch_structure,
    row_to_structure,
    seed,
)

app = FastAPI(
    title="ANATOMIA anatomical metadata",
    version="0.1.0",
    description=(
        "Read-only regional metadata for the ANATOMIA atlas. Content is written "
        "in the canonical TypeScript dataset and exported; this service does not "
        "invent anatomical information."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5177", "http://localhost:5177", "tauri://localhost"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    seed()


def _view_members(view: str | None) -> tuple[str, ...]:
    if view == "body":
        return ("body", "both")
    if view == "brain":
        return ("brain", "both")
    return ("body", "brain", "both")


def _matches_view(views: Iterable[str], view: str | None) -> bool:
    if view is None:
        return True
    return view in list(views)


@app.get("/api/health")
def health() -> dict[str, Any]:
    with connect() as connection:
        count = connection.execute("SELECT COUNT(*) FROM structures").fetchone()[0]
    return {"status": "ok", "structures": count}


@app.get("/api/systems")
def systems() -> list[dict[str, Any]]:
    with connect() as connection:
        rows = connection.execute(
            "SELECT system, COUNT(*) AS total FROM structures GROUP BY system ORDER BY total DESC"
        ).fetchall()
    return [{"id": row["system"], "total": row["total"]} for row in rows]


@app.get("/api/structures")
def structures(
    view: str | None = Query(default=None, pattern="^(body|brain)$"),
    system: str | None = None,
    limit: int = Query(default=200, ge=1, le=500),
) -> list[dict[str, Any]]:
    clauses: list[str] = []
    values: list[Any] = []
    if system:
        clauses.append("system = ?")
        values.append(system)
    where = f" WHERE {' AND '.join(clauses)}" if clauses else ""
    with connect() as connection:
        rows = connection.execute(
            f"SELECT * FROM structures{where} ORDER BY name LIMIT ?",
            (*values, limit),
        ).fetchall()

    records = [row_to_structure(row) for row in rows]
    return [record for record in records if _matches_view(record["views"], view)]


@app.get("/api/structures/{structure_id}")
def structure(structure_id: str) -> dict[str, Any]:
    with connect() as connection:
        row = fetch_structure(connection, structure_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Unknown structure id")
        record = row_to_structure(row)
        record["relations"] = [
            dict(relation) for relation in fetch_relations(connection, structure_id)
        ]
    return record


@app.get("/api/structures/{structure_id}/related")
def related(
    structure_id: str,
    view: str | None = Query(default=None, pattern="^(body|brain)$"),
) -> list[dict[str, Any]]:
    with connect() as connection:
        row = fetch_structure(connection, structure_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Unknown structure id")
        relations = fetch_relations(connection, structure_id)
        output: list[dict[str, Any]] = []
        for relation in relations:
            target = fetch_structure(connection, relation["target_id"])
            if target is None:
                continue
            target_record = row_to_structure(target)
            if not _matches_view(target_record["views"], view):
                continue
            output.append(
                {
                    "relation": relation["kind"],
                    "note": relation["note"],
                    "structure": {
                        "id": target_record["id"],
                        "name": target_record["name"],
                        "latin": target_record["latin"],
                        "system": target_record["system"],
                        "category": target_record["category"],
                    },
                }
            )
    return output


@app.get("/api/search")
def search(
    q: str = Query(min_length=1, max_length=120),
    view: str | None = Query(default=None, pattern="^(body|brain)$"),
    limit: int = Query(default=20, ge=1, le=100),
) -> list[dict[str, Any]]:
    pattern = f"%{q.strip()}%"
    with connect() as connection:
        rows = connection.execute(
            """
            SELECT * FROM structures
            WHERE name LIKE ? OR latin LIKE ? OR scientific_name LIKE ?
               OR description LIKE ? OR terminology LIKE ?
            ORDER BY CASE WHEN name LIKE ? THEN 0 ELSE 1 END, name
            LIMIT ?
            """,
            (pattern, pattern, pattern, pattern, pattern, f"%{q.strip()}%", limit * 2),
        ).fetchall()

    results: list[dict[str, Any]] = []
    for row in rows:
        record = row_to_structure(row)
        if not _matches_view(record["views"], view):
            continue
        results.append(
            {
                "id": record["id"],
                "name": record["name"],
                "latin": record["latin"],
                "system": record["system"],
                "category": record["category"],
                "views": record["views"],
            }
        )
        if len(results) >= limit:
            break
    return results


@app.get("/api/graph")
def graph(
    view: str | None = Query(default=None, pattern="^(body|brain)$"),
) -> dict[str, Any]:
    with connect() as connection:
        rows = connection.execute("SELECT * FROM structures ORDER BY name").fetchall()
        records = [row_to_structure(row) for row in rows]
        visible = [record for record in records if _matches_view(record["views"], view)]
        ids = {record["id"] for record in visible}
        relations = connection.execute(
            "SELECT source_id, target_id, kind, note FROM relations"
        ).fetchall()

    nodes = [
        {
            "id": record["id"],
            "name": record["name"],
            "system": record["system"],
            "category": record["category"],
            "views": record["views"],
        }
        for record in visible
    ]
    edges = [
        {
            "source": relation["source_id"],
            "target": relation["target_id"],
            "kind": relation["kind"],
            "note": relation["note"],
        }
        for relation in relations
        if relation["source_id"] in ids and relation["target_id"] in ids
    ]
    return {"nodes": nodes, "edges": edges}
