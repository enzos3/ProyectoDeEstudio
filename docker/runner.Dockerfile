FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends build-essential binutils file && rm -rf /var/lib/apt/lists/* && useradd -m runner
USER runner
WORKDIR /work
ENTRYPOINT ["/bin/sh"]
