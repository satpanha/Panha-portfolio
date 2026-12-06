# Sat Panha — Portfolio

A responsive personal portfolio built with React, Vite, Framer Motion, and Lucide icons. The site presents Sat Panha's software engineering experience, selected projects, technical capabilities, education, and leadership work.

## Project structure

- \`package.json\` and \`index.js\` — Root-level compatibility entry points for hosting platforms that still build from the repository root
- \`frontend/\` — React application and portfolio assets
- \`backend/\` — Express contact API that forwards messages to Telegram
- \`render.yaml\` — Render Blueprint configuration for the backend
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

This repository is a monorepo. The backend's package manifest and lockfile are inside \`backend/\`.

### Recommended Render configuration

Use these settings for the backend Web Service:

- **Root Directory:** \`backend\`
- **Build Command:** \`npm ci\`
- **Start Command:** \`npm start\`
- **Health Check Path:** \`/api/health\`

The backend is a plain Node.js Express service and does not need a frontend-style compilation step. Do not run \`npm run build\` inside \`backend/\`.

The root \`render.yaml\` declares these settings for a Render Blueprint. An existing manually-created Render service may need its dashboard settings updated separately; adding or merging \`render.yaml\` does not automatically change that service's existing Root Directory or commands.

### Root-level compatibility fallback

If an existing Render service continues to run from the repository root with the build command \`npm install; npm run build\`, the root \`package.json\` and \`index.js\` provide a compatibility entry point:

- Root \`npm install\` completes without needing a root dependency tree.
- Root \`npm run build\` installs the backend's locked production dependencies using \`npm --prefix backend ci --omit=dev\`.
- Root \`npm start\` launches the Express app through \`index.js\`.

This fallback is intended for a backend Web Service. It does not replace the recommended Render Root Directory setting for \`backend\`.

### Environment variables

Set these in **Render → Environment**:

- \`TELEGRAM_BOT_TOKEN\`
- \`TELEGRAM_CHAT_ID\`

Use the real values in the Render dashboard only. Never commit credentials to Git.

After deployment, check:

\`\`\`text
https://YOUR-BACKEND.onrender.com/api/health
\`\`\`

A healthy service returns JSON with \`ok: true\`.

## Deploy the frontend

Deploy the frontend separately (for example, as a Vercel project) with \`frontend/\` as its root directory. If the frontend and backend use different domains, configure the frontend API base URL and backend CORS allowlist to match the deployed domains.

## Security

- Never commit \`.env\` files, bot tokens, chat IDs, or private configuration.
- If a Telegram bot token has ever been committed to a public repository, revoke it with BotFather and replace it in local and deployment environment settings. Deleting the file does not remove it from Git history.
- Do not publish residential addresses, private phone numbers, or third-party reference contact details.
- Use anonymized screenshots and descriptions for private or employer-owned work.

## Portfolio links

- GitHub: https://github.com/satpanha
- LinkedIn: https://www.linkedin.com/in/sat-panha/
- Email: satpanha618@gmail.com
