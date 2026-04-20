# Persian Search Platform

A full-stack Persian (RTL) web application that combines a search engine interface, AI-powered answers, a news system, a services marketplace, and a directory of useful websites.

The project is split into:

- `client/`: React + TanStack Router frontend
- `server/`: Node.js + Express backend (proxy + parser)

---

## Overview

This platform delivers a Google-like search experience for Persian users and extends it with multi-section content and personalization.

Core capabilities:

- Persian-first RTL interface
- Search results fetched through backend scraping/parsing
- AI answer generation based on fetched search results
- News listing and detail modal experience
- Service listing and submission UI
- Useful websites directory by category
- User settings (theme, font size, search filter)

---

## Architecture

```text
Client (React + TanStack Router)
				|
				| HTTP (REST)
				v
Server (Node.js + Express)
				|
				| Fetch HTML / AI API
				v
search.bertina.ir
```

Data flow:

1. User submits a search query in the frontend.
2. Frontend calls backend `/search`.
3. Backend fetches raw HTML from `search.bertina.ir`.
4. Backend parses and normalizes data with Cheerio.
5. Frontend sends parsed data to backend `/ai-answer`.
6. Backend proxies AI request and returns generated answer.
7. Frontend renders tabs (all/images/videos), web results, and AI answer.

---

## Project Structure

```text
Aninet/
├─ client/                 # Frontend app (Vite + React + TanStack)
├─ server/                 # Backend API (Express + Axios + Cheerio)
├─ package.json            # Root scripts for running both apps
└─ REDME.md                # Project documentation
```

---

## Backend

Location: `server/`

### Description

The backend acts as a proxy + parser layer:

- Sends search requests to an external search provider
- Receives raw HTML pages
- Extracts structured fields from HTML
- Decodes redirected Base64 destination URLs
- Returns clean JSON for UI rendering
- Proxies AI answer requests

### Tech Stack

- Node.js
- Express
- Axios
- Cheerio
- CORS

### API Endpoints

#### `GET /search`

Query params:

| Param | Type   | Required | Description  |
| ----- | ------ | -------- | ------------ |
| q     | string | Yes      | Search query |
| page  | number | No       | Page number  |

Example request:

```http
/search?q=hello&page=1
```

Example response shape:

```json
{
  "results": [
    {
      "title": "Hello (Adele song)",
      "link": "https://en.wikipedia.org/wiki/Hello_(Adele_song)",
      "description": "...",
      "site": "en.wikipedia.org"
    }
  ],
  "resultsForAI": [
    {
      "title": "Hello (Adele song)",
      "url": "https://en.wikipedia.org/wiki/Hello_(Adele_song)",
      "snippet": "...",
      "displayUrl": "en.wikipedia.org",
      "position": 1,
      "date": null,
      "attributes": null,
      "rating": null,
      "domain": "en.wikipedia.org"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 7,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### `POST /ai-answer`

Accepts a JSON body with query and search results, then proxies it to the upstream AI endpoint.

Typical payload fields:

- `query`
- `searchResults`
- `hasMore`
- `timeTaken`
- `showingResultsFor`
- `cacheStatus`

#### `GET /`

Health/basic response endpoint.

### Run Backend

```bash
cd server
pnpm install
pnpm dev
```

Server default URL:

```text
http://localhost:3001
```

---

## Frontend

Location: `client/`

### Description

The frontend is a modern React application focused on Persian UX:

- RTL layout
- Persian typography (Vazir font family)
- Mobile-first responsive design
- Animated components using Framer Motion
- Theme and display personalization

### Tech Stack

- React 19
- Vite
- TypeScript
- TanStack Router
- TanStack React Query
- Tailwind CSS v4
- Radix UI primitives
- Framer Motion

### Main Pages

#### Home (`/`)

- Hero search input
- Latest 4 news cards
- Link to full news page

#### Search (`/search`)

- Query-based search results
- Tabs: All, Images, Videos
- AI answer box in the All tab
- Web results list with source and description

#### News (`/news`)

- Full news listing grid
- Card-based presentation with optional image content

#### Services (`/services`)

- Search/filter services
- Add new service form (client-side)
- Service cards with optional pricing

#### Websites (`/websites`)

- Categorized useful website directory
- Category-aware filtering

#### Settings (`/settings`)

- Theme switch (light/dark)
- Font size selection (small/medium/large)
- Search filter mode (all/iranian)

### Frontend Environment

Create/update `client/.env`:

```bash
VITE_API_URL="http://localhost:3001"
```

### Run Frontend

```bash
cd client
pnpm install
pnpm dev
```

---

## Run Full Project (Monorepo Root)

From the repository root:

```bash
pnpm install
pnpm dev
```

Available root scripts:

- `pnpm client`: runs frontend dev server
- `pnpm server`: runs backend in watch mode
- `pnpm dev`: runs both concurrently

---

## Design System Highlights

- RTL-by-default HTML direction
- Vazir font family from local assets
- Calm palette with blue primary + indigo accent
- Rounded card-based UI language
- Light and dark theme tokens via CSS variables
- Subtle transition and motion-driven interactions

---

## Notes and Limitations

- Search depends on HTML scraping from an external source.
- If upstream HTML structure changes, parser selectors may break.
- For production readiness, consider:
  - Response caching (for example Redis)
  - Rate limiting and abuse protection
  - Retry/backoff and stronger error handling
  - Monitoring and structured logging

---

## Future Improvements

- Redis caching layer for frequent queries
- Search suggestions/autocomplete
- Better AI answer formatting and citation support
- Search history and saved queries
- Optional SSR migration (for example Next.js)
- Infinite scrolling for result pages

---

## Summary

This project provides a complete Persian search experience by integrating:

- Search UI and parsed web results
- AI-powered answer generation
- News content modules
- Service marketplace-style listings
- Useful websites directory
- Personalization settings

It is built to be extensible, modern, and user-friendly with a strong RTL/Persian-first focus.
