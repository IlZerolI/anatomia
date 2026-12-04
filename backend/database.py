"""SQLite storage for the ANATOMIA anatomical metadata service.

The service reads `data/anatomy.json`, which is produced from the canonical
TypeScript dataset by `bun run export:data`. That keeps one source of truth: the
Python service never invents or edits anatomical content.
"""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent
DATASET = ROOT.parent / "data" / "anatomy.json"
DATABASE = Path(__file__).resolve().parent / "anatomia.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS structures (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    latin TEXT,
    scientific_name TEXT,
    category TEXT NOT NULL,
    system TEXT NOT NULL,
    region TEXT NOT NULL,
    parent_id TEXT,
    brain_parent_id TEXT,
    location TEXT NOT NULL,
    description TEXT NOT NULL,
    functions TEXT NOT NULL,
    attributes TEXT NOT NULL,
    facts TEXT NOT NULL,
    terminology TEXT NOT NULL,
    references_json TEXT NOT NULL,
    parts TEXT NOT NULL,
    view TEXT NOT NULL,
    hemisphere TEXT,
    mirrored INTEGER NOT NULL DEFAULT 0,
    model_url TEXT,
    views TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS relations (
    source_id TEXT NOT NULL,
    target_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    note TEXT,
    PRIMARY KEY (source_id, target_id, kind),
    FOREIGN KEY (source_id) REFERENCES structures(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
"""


def connect() -> sqlite3.Connection:
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def _dump(value: Any) -> str:
    return json.dumps(value, separators=(",", ":"), ensure_ascii=False)


def seed(force: bool = False) -> int:
    """Create the schema and load the exported dataset if the database is empty."""
    if not DATASET.exists():
        raise SystemExit(
            "data/anatomy.json is missing. Run `bun run export:data` in the project root first."
        )

    payload = json.loads(DATASET.read_text(encoding="utf-8"))
    structures = payload["structures"]

    with connect() as connection:
        connection.executescript(SCHEMA)
        count = connection.execute("SELECT COUNT(*) FROM structures").fetchone()[0]
        if count and not force:
            return count

        if force:
            connection.execute("DELETE FROM relations")
            connection.execute("DELETE FROM structures")

        for structure in structures:
            connection.execute(
                """
                INSERT OR REPLACE INTO structures (
                    id, name, latin, scientific_name, category, system, region,
                    parent_id, brain_parent_id, location, description, functions,
                    attributes, facts, terminology, references_json, parts, view,
                    hemisphere, mirrored, model_url, views
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    structure["id"],
                    structure["name"],
                    structure.get("latin"),
                    structure.get("scientificName"),
                    structure["category"],
                    structure["system"],
                    structure["region"],
                    structure.get("parentId"),
                    structure.get("brainParentId"),
                    structure["location"],
                    structure["description"],
                    _dump(structure["functions"]),
                    _dump(structure["attributes"]),
                    _dump(structure.get("facts") or []),
                    _dump(structure.get("terminology") or []),
                    _dump(structure["references"]),
                    _dump(structure["parts"]),
                    structure["view"],
                    structure.get("hemisphere"),
                    1 if structure.get("mirrored") else 0,
                    structure.get("modelUrl"),
                    _dump(structure["views"]),
                ),
            )
            for relation in structure["relations"]:
                connection.execute(
                    """
                    INSERT OR REPLACE INTO relations (source_id, target_id, kind, note)
                    VALUES (?, ?, ?, ?)
                    """,
                    (
                        structure["id"],
                        relation["id"],
                        relation["kind"],
                        relation.get("note"),
                    ),
                )

        connection.execute(
            "INSERT OR REPLACE INTO meta (key, value) VALUES ('version', ?)",
            (str(payload.get("version", 1)),),
        )
        connection.commit()
        return connection.execute("SELECT COUNT(*) FROM structures").fetchone()[0]


def row_to_structure(row: sqlite3.Row) -> dict[str, Any]:
    """Reconstruct an API structure record from a database row."""
    data = dict(row)
    for key in ("functions", "attributes", "facts", "terminology", "references_json", "parts", "views"):
        data[key] = json.loads(data[key])
    data["references"] = data.pop("references_json")
    data["mirrored"] = bool(data["mirrored"])
    return data


def fetch_structure(connection: sqlite3.Connection, structure_id: str) -> sqlite3.Row | None:
    return connection.execute(
        "SELECT * FROM structures WHERE id = ?", (structure_id,)
    ).fetchone()


def fetch_relations(connection: sqlite3.Connection, structure_id: str) -> list[sqlite3.Row]:
    return list(
        connection.execute(
            "SELECT source_id, target_id, kind, note FROM relations WHERE source_id = ? ORDER BY target_id",
            (structure_id,),
        ).fetchall()
    )
