# Systems Notebook

Local notebook for studying C, Linux and computer systems through reproducible experiments. It has a React/Vite interface, an Express REST API, SQLite persistence, Markdown notes, C compile/run history, assembly and binary inspection.

## Quick start

```powershell
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open `http://localhost:5173`. The API is `http://localhost:3001/api/health`.

## Commands

```powershell
npm run build
npm run typecheck
npm test
npm run tools:check
docker build -f docker/runner.Dockerfile -t systems-notebook-c-runner .
```

## Architecture

`apps/web` is the browser UI. `apps/api` owns the REST API, SQLite schema/seed and runner. SQL is direct and deliberately small: migrations are plain, inspectable statements. The runner uses `spawn(command, args)`, a compiler/option allowlist, temporary workspaces, output caps and timeouts; it never invokes a shell with user input.

The current MVP runs locally. Local execution is **not a security boundary**: run only trusted C. The included Docker image is the recommended base for an isolated runner, but connecting the API to Docker is intentionally not claimed complete yet.

Data is `data/systems-notebook.sqlite`; copy that file for a backup. Delete it and run migrate/seed for a development reset.

## Linux / WSL2

Ubuntu/Debian: install Node 22+, `build-essential`, `binutils`, and optionally Docker. In WSL2, keep the repository under the Linux filesystem rather than `/mnt/c` when performance matters. Windows without WSL2 is supported for UI/API only unless a compatible `gcc`/binutils toolchain is installed.

## Limits

Source 256 KB, stdin 64 KB, stdout/stderr 512 KB each, default execution timeout 2 seconds (the server currently centralizes a 10-second hard maximum). Compiler flags are selected by the API and are never arbitrary user strings.

See [architecture](docs/architecture.md), [runner security](docs/runner-security.md), [data model](docs/data-model.md), [API](docs/api.md), [Linux setup](docs/linux-setup.md), and [roadmap](docs/roadmap.md).
