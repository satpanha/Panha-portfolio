# Sat Panha — Portfolio

A responsive personal portfolio built with React, Vite, Framer Motion, and Lucide icons. The site presents Sat Panha's software engineering experience, selected projects, technical capabilities, education, and leadership work.

## Project structure

- \`frontend/\` — React application and portfolio assets
- \`backend/\` — Express contact API that forwards messages to Telegram
- \`render.yaml\` — Render Blueprint configuration for the backend service
- \`vercel.json\` — Vercel routing and deployment configuration

## Run locally

1. Start the contact backend:
   - Open a terminal in \`backend/\`
   - Run \`npm ci\`
   - Copy \`.env.example\` to \`.env\`
   - Add your Telegram bot token and chat ID to \`.env\`
   - Run \`npm start\`

2. Start the frontend:
   - Open another terminal in \`frontend/\`
   - Run \`npm ci\`
   - Run \`npm run dev\`
   - Open the local Vite URL shown in the terminal

The Vite development server proxies \`/api\` requests to the backend on port 3001.

## Build the frontend

From \`frontend/\`, run:

- \`npm ci\`
- \`npm run build\`
- \`npm run preview\`

## Deploy the backend to Render

This repository is a monorepo. The backend's \`package.json\` and \`package-lock.json\` are inside \`backend/\`, not at the repository root.

The root \`render.yaml\` defines the backend service with the correct working directory and commands:

- **Root Directory:** \`backend\`
- **Build Command:** \`npm ci\`
- **Start Command:** \`npm start\`
- **Health Check Path:** \`/api/health\`

The backend is a Node.js Express service and does not require a separate compilation/build step. Do not use \`npm run build\` for the backend.

### Configure an existing Render service

If the backend service was created manually rather than from the Blueprint, update these fields in **Render → Service → Settings → Build & Deploy**:

1. Set Root Directory to \`backend\`.
2. Set Build Command to \`npm ci\`.
3. Set Start Command to \`npm start\`.
4. Set Health Check Path to \`/api/health\`, if the field is available.

Then add the following environment variables under **Environment**:

- \`TELEGRAM_BOT_TOKEN\`
- \`TELEGRAM_CHAT_ID\`

Use the real values in the Render dashboard only. Never commit credentials to Git.

After deployment, check:

\`\`\`text
https://YOUR-BACKEND.onrender.com/api/health
\`\`\`

A healthy service returns JSON with \`ok: true\`.

### Deploy from the Render Blueprint

To create the backend service using the repository configuration, create a new Blueprint in Render and select this repository. Render reads the root \`render.yaml\` and prompts for the two Telegram environment variables.

The Blueprint defines the backend only. Deploy the frontend separately (for example, as a Vercel project with \`frontend/\` as its root directory).

## Security

- Never commit \`.env\` files, bot tokens, chat IDs, or private configuration.
- If a Telegram bot token has ever been committed to a public repository, revoke it with BotFather and replace it in local and deployment environment settings. Deleting the file does not remove it from Git history.
- Do not publish residential addresses, private phone numbers, or third-party reference contact details.
- Use anonymized screenshots and descriptions for private or employer-owned work.

## Portfolio links

- GitHub: https://github.com/satpanha
- LinkedIn: https://www.linkedin.com/in/sat-panha/
- Email: satpanha618@gmail.com
