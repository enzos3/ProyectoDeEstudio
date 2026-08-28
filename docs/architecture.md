# Architecture

The browser talks only to `/api`. Express validates requests with Zod and stores notebook data in SQLite. The runner writes one source file in a unique temporary directory, calls tools through `spawn` with fixed argument arrays, captures output, persists one run row, then removes the directory. Artifacts are assembly or tool output stored with the run. Errors use `{ error: { code, message } }`.
