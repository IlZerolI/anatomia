# ANATOMIA metadata service

Read-only anatomical metadata over SQLite, exposed with FastAPI.

The data is **not authored here**. `data/anatomy.json` is exported from the
canonical TypeScript dataset:

```bash
cd ..
bun run export:data
```

The SQLite database is created and seeded automatically on startup from that file.

## Run

```bash
cd backend
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt      # Windows
.venv/Scripts/python -m uvicorn main:app --reload --port 8010  # Windows

# macOS / Linux
# .venv/bin/python -m pip install -r requirements.txt
# .venv/bin/python -m uvicorn main:app --reload --port 8010
```

OpenAPI docs: <http://127.0.0.1:8010/docs>

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Status and record count |
| GET | `/api/systems` | Record counts per body system |
| GET | `/api/structures?view=body&system=skeletal` | List records, filterable by explorer and system |
| GET | `/api/structures/{id}` | One full record with relations |
| GET | `/api/structures/{id}/related?view=brain` | Outgoing relationships in a given explorer |
| GET | `/api/search?q=hippocampus&view=brain` | Name/Latin/synonym/term search |
| GET | `/api/graph?view=body` | Nodes and edges for the knowledge graph |

## Notes

- The database is derived state. Delete `anatomia.db` to reseed.
- `seed(force=True)` rebuilds from the exported dataset; it is called on startup
  when the file is missing.
- CORS allows the local Vite origin (`127.0.0.1:5177`) and the Tauri origin.
- The service is optional: the frontend reads the TypeScript dataset directly.
