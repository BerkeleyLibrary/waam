# West African Arabic Manuscript Database

## Getting Started

Use Docker Desktop with Compose v2. The local stack creates a MariaDB 13.1 database from `data/test-data.sql` and serves the production build on port 3002.

```sh
docker --context desktop-linux compose up --build --wait
docker --context desktop-linux compose exec app bin/test
open http://localhost:3002
```

Use the local Docker context for your machine. The new `db-13-volume` leaves previous MariaDB 10 volumes untouched. Export any local data you want to keep before switching databases. The bundled credentials and fixture data are for development only.

```sh
docker --context desktop-linux compose down
```

## Development

For live client updates, use Node 26 and npm. Set `DATABASE_URL` to a MySQL-compatible database reachable from the host. The Compose database is internal to its network.

```sh
npm ci
npm ci --prefix client
npm start
```

The development server on port 3000 proxies API requests to port 3002. For a production build, run `npm run build --prefix client` followed by `npm run server`.

## Tests

Run the browser tests against the local Compose stack and its fixture data.

```sh
cd client
npm ci
npx playwright install chromium
npm test
```

Set `CHROME_CHANNEL=chrome` to use installed Chrome or `WAAM_URL` to change the local test URL.

## Configuration

- Set `DATABASE_URL` and `SESSION_SECRET` through environment variables or Docker secrets. Use a random session secret of at least 32 bytes. Without one, the server generates a new secret at startup. Sessions are held in memory per process. Existing sessions and old remember-me cookies will require a new login after this upgrade.
- Set `COOKIE_SECURE=true` behind an HTTPS proxy that sets and overwrites `X-Forwarded-Proto`. Limit direct access to the server to that proxy.
- `API_PORT` defaults to 3002.
- `REACT_APP_GOOGLE_ANALYTICS_ACCOUNT_ID` and `REACT_APP_GOOGLE_MAPS_API_KEY` are public client build settings. Use a browser key restricted to the site's origins and the Maps JavaScript API.

## Search indexes

Rebuild the author and manuscript indexes after updating content. The read-only site does not need scheduled indexing.

```sh
docker --context desktop-linux compose run --rm app run search-index
```

Use `search:authors` or `search:manuscripts` to update one index.
