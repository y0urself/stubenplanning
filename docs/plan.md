# StubenPlanning project plan

A builder should be able to answer three questions before starting a session.
What is left to build? Where will it fit? Which parts are missing?

## First version · Explore a build

A **project** represents one build. A **module** is a section the builder
can plan and track independently. It can be a building, a wall or a piece
of landscape. Width and depth describe its rectangular footprint in studs.

The [API](../backend/src/stubenplanning/main.py) serves a single fictional
project through `GET /api/modules`. The [frontend](../frontend/src/ModulePlan.tsx)
filters that list locally. The drawings use a common scale. Progress counts
built modules, so a pier and a market each count once regardless of area.

To check the demo, compare the 16 × 16 lighthouse with the 32 × 16 fish
market. Filter by status and confirm that the total stays at three of six
built. With the API stopped, reload the page and check that restarting
the API and selecting **Retry** restores the plan.

## Next steps

| Milestone | What a builder can verify |
| --- | --- |
| Save a project | Create two projects with a module of the same name in each. Edit one module's dimensions, notes and status. Restart the app and check that the projects remain independent. |
| Run locally with Compose | Start the app and PostgreSQL from a clean checkout. Recreate the containers, keep the data and verify a backup by restoring it into a fresh database. |
| Arrange a layout | Place modules on a stud grid, rotate a rectangular footprint and see when it overlaps another module or extends beyond the table. |
| Plan materials | Assign colors by purpose, enter quantities by part and color, then compare the combined requirements with stock. Count each available part once across the project. |

## Implementation decisions

- Keep the API, frontend and schema migrations in this repository. A change to
  the module contract can ship with its consumer and tests in the same PR.
- Introduce PostgreSQL with the first saved project. Use project-scoped module
  queries and test isolation with two projects. Keep the demo opt-in for
  persistent installations so a new project starts empty.
- Serve the built frontend and API from the same origin for local deployment.
  Node.js will only be needed to build the frontend.
- Keep personal plans, stock and database backups out of source control.
  Use fictional fixtures for demos and tests. A future parts catalog import
  should be optional. Shop selection and price optimization are separate work.
