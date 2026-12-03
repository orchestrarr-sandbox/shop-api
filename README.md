# shop-api

A **deliberately rotten** little Express application of a sandbox organisation. It exists to test an orchestrator of coding agents end to end:
find the problems, fix them, merge, deploy to a test machine, verify.

> Never reuse anything from this repository. Everything wrong in it is wrong on purpose. See [SCENARIOS.md](SCENARIOS.md).

```bash
npm install
npm test
npm start            # http://localhost:3000/health
docker compose up -d --build   # http://localhost:3100/health
```

## Dependency notes

- `lodash` was upgraded to 4.18.1 (prototype pollution fix).
- `minimist` (0.0.8, abandoned, no fix available) was removed. It was used only in `server.js` to read `--port`. That is now done by a small `portFromArgs` function (supports `--port 8080` and `--port=8080`), which has no dependencies and works on the Node 14 image. No call-site features beyond `--port` were in use. The lockfile no longer contains the vulnerable top-level minimist.
