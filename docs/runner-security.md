# Runner security

Local mode uses the current user and is unsafe for hostile code despite timeout/output limits. It can read files, use the network, fork processes, or exploit the host. Do not expose this API to the internet. The Docker image is intended for a future isolated execution path: use `--network none --read-only --memory 128m --cpus .5 --pids-limit 64`, a non-root user and an ephemeral workspace. Docker integration is not wired in this MVP, so local mode is explicitly warned in the API.
