# Taneh22 Telegram Mini App starter

This starter provides a Mini App UI and a small Telegram bot. The typed phone field is local-only. Actual contact sharing uses Telegram's native `requestContact()` prompt. The bot accepts only a contact whose `user_id` matches the sender and deliberately does not store or log the number.

## Run locally
Requires Node.js 20+.
1. `npm install`
2. Copy `.env.example` to `.env`.
3. Set `BOT_TOKEN` to the secret token from BotFather.
4. Set `WEB_APP_URL` to your public HTTPS app URL.
5. `npm start`

Telegram cannot open a localhost page on your phone; deploy it first.

## Deploy with Render
1. Put this folder in a private GitHub repository.
2. Create a Render **Web Service** connected to that repository.
3. Build command: `npm install`; start command: `npm start`.
4. Add environment variables `BOT_TOKEN` and `WEB_APP_URL`.
5. Deploy, copy the HTTPS Render URL into `WEB_APP_URL`, then redeploy.
6. Never commit `.env` or put the bot token in browser code.

## Connect BotFather
Use the exact bot username shown by BotFather. In @BotFather, configure the bot's menu button or Main Mini App URL to your deployed HTTPS URL. The `/start` command also sends an inline **Open Mini App** button.

## Test
Open the bot in Telegram, send `/start`, open the Mini App, and press **Share my phone number with the bot**. Approve or cancel Telegram's native prompt. If approved, Telegram sends a contact update to the bot. The starter confirms receipt without saving the number.

Official docs: https://core.telegram.org/bots/webapps
