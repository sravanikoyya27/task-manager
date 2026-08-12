# Task Manager

A simple, single-user task manager. Sign in with your email, then create tasks
with a title, description, due date, and priority. Open tasks are sorted by due
date (soonest first) with friendly relative labels like "Due tomorrow" and a red
"Overdue" warning; completed tasks collapse into their own section. Every task is
private to the account that created it.

The live app is hosted on AWS Amplify. Each user only ever sees their own tasks —
this is enforced on the server, not just in the browser.

**Live app:** https://main.d11s7txln683uo.amplifyapp.com

## Features

- **Email auth** — sign up / sign in via Amazon Cognito, using Amplify's
  prebuilt `<Authenticator>` UI.
- **Tasks** — create tasks with title (required), description, due date, and
  priority (Low / Medium / High).
- **Live updates** — the task list updates in real time as tasks are added,
  completed, reopened, or deleted; no refresh needed.
- **Complete / reopen / delete** — check off a task (it moves to a collapsible
  "Completed" section), reopen it, or delete it with a confirmation prompt.
- **Owner-based privacy** — each task belongs to the user who created it, and
  the backend refuses any access to another user's tasks.

## Tech stack

| Layer      | Technology                                             |
| ---------- | ------------------------------------------------------ |
| Frontend   | React 18 + TypeScript, built with Vite                 |
| Styling    | Plain CSS (no UI framework), light/dark aware          |
| Auth       | AWS Amplify Gen 2 + Amazon Cognito                     |
| Data       | AWS Amplify Gen 2 Data (AWS AppSync + DynamoDB)         |
| Hosting/CI | AWS Amplify Hosting (auto-deploys on push to `main`)   |

## Running locally

**Prerequisites**

- Node.js 18+ (developed on Node 22)
- An AWS account, with credentials configured for the Amplify CLI
  (see [Amplify account setup](https://docs.amplify.aws/react/start/account-setup/))

**Steps**

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Amplify **sandbox** in one terminal. This deploys a personal
   backend (Cognito + AppSync + DynamoDB) to your AWS account and generates
   `amplify_outputs.json` locally. Leave it running — it redeploys when you edit
   anything under `amplify/`:

   ```bash
   npx ampx sandbox
   ```

3. In a second terminal, start the Vite dev server:

   ```bash
   npm run dev
   ```

4. Open the printed URL (default http://localhost:5173). Create an account with
   your email, confirm the verification code Cognito emails you, and start
   adding tasks.

To tear down the sandbox's cloud resources when you're done:

```bash
npx ampx sandbox delete
```

## Project structure

```
amplify/
  auth/resource.ts      # email sign-up / sign-in
  data/resource.ts      # Task model + owner-based authorization
  backend.ts            # wires auth + data together
src/
  components/           # AddTaskForm, TaskList, TaskRow, Header
  pages/                # Home
  data/client.ts        # typed Amplify data client + task mutations
  main.tsx              # Amplify.configure + <Authenticator> gate
```

> `amplify_outputs.json` is generated per-environment (by the sandbox locally,
> and by the Amplify Hosting build in the cloud) and is intentionally not
> committed.

## Scripts

- `npm run dev` — start the local dev server
- `npm run build` — type-check and produce a production build in `dist/`
- `npm run preview` — serve the production build locally
