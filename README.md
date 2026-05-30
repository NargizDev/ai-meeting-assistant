# AI Meeting Assistant

Day 1 MVP for an AI meeting assistant: upload meeting context, generate a transcript placeholder when needed, extract summary, decisions, action items, risks, and open questions, then save the result locally.

## Stack

- Web: Next.js
- API: Node.js + Express
- Storage: local JSON file for day 1 persistence

## Run locally

```bash
npm install
npm run dev
```

Web app: http://localhost:3000  
API: http://localhost:4000

Copy `.env.example` to `.env` when you need to override ports or origins.

## Day 1 scope

- Create a meeting from an audio file and/or pasted transcript.
- Persist meeting metadata, transcript, and structured notes.
- Browse saved meetings.
- Keep AI/transcription behind a small service boundary so a real provider can replace the current local heuristic.

## Day 2 backlog

- Add real transcription provider integration.
- Add speaker diarization and timestamps.
- Replace JSON persistence with SQLite or Postgres.
- Add export to Markdown/Google Docs.
- Add authentication and workspace ownership.
