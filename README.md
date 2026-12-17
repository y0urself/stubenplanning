# StubenPlanning

Plan a modular brick build, one section at a time. Compare footprints in studs,
filter modules by build status and see how much of the project is complete.

The first version shows **Harbor village**, a read-only demo with six fictional
modules. It runs locally without a database, an account or API keys. The
[project plan](docs/plan.md) describes how to move from this demo to saved projects.

## Run locally

Use [uv](https://docs.astral.sh/uv/getting-started/installation/),
[Node.js 24](https://nodejs.org/en/download) and
[pnpm 11](https://pnpm.io/installation). The backend selects Python 3.13
and the frontend pins pnpm in `package.json`.

Clone the repository and open two terminals in its root.

```sh
git clone https://github.com/y0urself/stubenplanning.git
cd stubenplanning
```

Start the FastAPI server in the first terminal.

```sh
cd backend
uv sync --locked
uv run --no-sync uvicorn stubenplanning.main:app --reload
```

Start the React and TypeScript frontend in the second terminal.

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [the module plan](http://127.0.0.1:5173). Select **Planned** to see
three remaining modules. The progress bar still counts the entire project.
Use **All** to show all six again.

Vite forwards `/api` requests to FastAPI on port 8000. If the plan fails
to load, check [the module endpoint](http://127.0.0.1:8000/api/modules),
then select **Retry**. The [API docs](http://127.0.0.1:8000/docs) show the
response schema. Stop both servers with Ctrl+C.

## Run the CI checks

After installing the locked dependencies, run these commands in `backend/`.

```sh
uv run --no-sync ruff format --check .
uv run --no-sync ruff check .
uv run --no-sync pytest
```

In `frontend/`, run the TypeScript check and build the static files in `dist/`.

```sh
pnpm run build
```
