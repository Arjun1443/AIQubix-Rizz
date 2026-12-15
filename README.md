# AIQUBIX-RIZZ

AIQUBIX-RIZZ is a visual workflow automation and AI orchestration studio.

## Current MVP
- Responsive automation dashboard
- React Flow visual canvas with draggable/connectable workflow nodes
- Starter workflow templates
- Add-step palette for triggers, AI, logic and actions
- Browser-local workflow draft persistence
- Demo execution interaction and activity overview
- Optional Groq-powered workflow planning API route

## Stack
- Next.js App Router + TypeScript
- React Flow (@xyflow/react)
- Lucide icons
- Groq Chat Completions API (server-side key only)

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```
Set `GROQ_API_KEY` in `.env.local` to enable the workflow copilot. Never expose provider keys in client-side code.

## Deploy to Vercel
Import this repository as a new Vercel project, framework preset Next.js, root directory `./`. Add `GROQ_API_KEY` as an encrypted environment variable and redeploy. The API route is `/api/ai`.

## Important MVP boundaries
Workflow canvas edits currently persist in the current browser only. The Test workflow button is a demo interaction, not a production execution engine. Authentication, multi-user persistence, durable queues, secrets vault, integration execution, scheduling and audit logs are planned phases. Use a separate persistent worker service (e.g. Redis + BullMQ) for long-running executions; do not run durable workflow jobs inside Vercel serverless functions.

## Initial free-tier proposal
20 invited users, 5 workflows per user, 500 monthly test executions, 3 agents per user, 100 MB storage per user. Enforce limits server-side when authentication and database persistence are implemented.
