# Flat JSON CRUD Playground

A thin Hono + Node.js application demonstrating every public operation exposed by `json-file-operations-store`. The browser talks only to HTTP endpoints; the server uses the npm Store package for all JSON-file access.

## Run

Requirements: Node.js 20 or newer.

```bash
npm install
npm run start
```

Open http://localhost:3000. The data file is `data/receipts.json`.

## Test

```bash
npm test
```

## Exposed Store operations

### Read
`readAll`, `readById`, `readByIds`, `readFirst`, `readLast`, `readByIndex`, `readByPath`.

### Create
`append`, `appendWithTimeStamp`, `appendWithTSToken`, `appendMany`, `prepend`, `insertAt`.

### Update
`updateById`, `replaceById`, `mergeById`, `updateMany`, `updateWithTimeStamp`.

### Delete
`deleteById`, `deleteByIds`, `deleteByPath`, `deleteAt`, `deleteAll`.

Each operation has its own endpoint under `/api/receipts/`. The UI includes an operation selector and editable JSON payload examples. `GET /api/operations` returns the operation catalog.

## Architecture

- `dataStore.js`: creates the single Store instance.
- `app.js`: configures the data root, mounts API routes and serves static files.
- `api/`: HTTP endpoints; receives the Store by dependency injection.
- `public/`: lightweight frontend; no direct filesystem or npm-package imports.
- `data/receipts.json`: flat JSON data.

All endpoint operations call `dataStore.resource("receipts")`. The UI is a generic API explorer rather than a domain-specific receipt management product.
# json-file-crud
