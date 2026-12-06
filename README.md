# Sat Panha — Portfolio

A responsive personal portfolio built with React, Vite, Framer Motion, and Lucide icons. The site presents Sat Panha's software engineering experience, selected projects, technical capabilities, education, and leadership work.

## Project structure

- frontend/ — React application and portfolio assets
- backend/ — Express contact endpoint that forwards messages to Telegram
- vercel.json — Vercel routing and deployment configuration

## Run locally

1. Start the contact backend:
   - Open a terminal in backend/
   - Run npm install
   - Copy .env.example to .env
   - Add your Telegram bot token and chat ID to .env
   - Run npm start

2. Start the frontend:
   - Open another terminal in frontend/
   - Run npm install
   - Run npm run dev
   - Open the local Vite URL shown in the terminal

The Vite development server proxies /api requests to the backend on port 3001.

## Build

From frontend/, run:

- npm run build
- npm run preview

## Deployment

The repository includes Vercel configuration for the frontend and backend. Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID as environment variables in the deployment platform. Do not rely on a committed .env file.

## Security

- Never commit .env files, bot tokens, chat IDs, or private configuration.
- If a Telegram bot token has ever been committed to a public repository, revoke it with BotFather and replace it in local and deployment environment settings. Deleting the file does not remove it from Git history.
- Do not publish residential addresses, private phone numbers, or third-party reference contact details.
- Use anonymized screenshots and descriptions for private or employer-owned work.

## Portfolio links

- GitHub: https://github.com/satpanha
- LinkedIn: https://www.linkedin.com/in/sat-panha/
- Email: satpanha618@gmail.com
