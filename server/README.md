# OmniEskay Backend

Express.js API server for the OmniEskay portfolio.

## Setup

```bash
cd server
cp .env.example .env
# Fill in your env vars
npm install
npm run dev
```

## Environment Variables

| Variable         | Description                        | Required |
| ---------------- | ---------------------------------- | -------- |
| `PORT`           | Server port (default: 5000)        | Yes      |
| `EMAIL_USER`     | Gmail address for contact form     | No       |
| `EMAIL_PASS`     | Gmail app password                 | No       |
| `GITHUB_TOKEN`   | GitHub personal access token       | No       |
| `GITHUB_USERNAME`| GitHub username for projects       | No       |
| `CLIENT_URL`     | Frontend origin for CORS           | No       |

## Endpoints

### `GET /api/health`
Returns server status.
```json
{ "status": "ok", "timestamp": "2024-01-01T00:00:00.000Z" }
```

### `POST /api/contact`
Send a contact form message.
```json
{ "name": "string", "email": "string", "message": "string" }
```

### `GET /api/projects`
Returns public GitHub repositories sorted by stars.
```json
{ "success": true, "data": [...] }
```
