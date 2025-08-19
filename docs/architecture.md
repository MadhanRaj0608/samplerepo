# Architecture (Draft)

**Goal:** Keep it simple for hackathon speed.

- client (static) -> calls -> server (Express API)
- server handles uploads (Multer), forwards to ML service (future), returns result.
- Optional ML service can be a separate container or function.

## Diagram (text)
[Client] --HTTP--> [Express API] --(future)--> [ML Service] --(storage/DB optional)
