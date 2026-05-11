# CoinWex Wallet (Frontend Template)

A lightweight **mobile-first wallet UI** (HTML/CSS/JS) with a few simple PHP endpoints (e.g. profile/balance) that can be swapped for real APIs later.

## Features

- Responsive wallet screens (login, home, profile, verification flows, etc.)
- Static assets (CSS, JS, fonts, images)
- Simple PHP endpoints under `get-*` for demo data

## Project structure

- `*.html`: application screens/pages
- `css/`: stylesheets (Bootstrap + custom styles)
- `js/`: front-end scripts
- `images/`, `fonts/`: static assets
- `get-profile/`, `get-balance/`, `get-article/`, `get-notification/`: PHP demo endpoints
- `answer.php`: example OpenAI request handler (requires env var; see below)

## Run locally

### Option A: Static preview (no PHP)

Open `index.html` in your browser.

### Option B: Run with PHP (recommended)

From the project root:

```bash
php -S localhost:8000
```

Then open `http://localhost:8000/index.html`.

## Environment variables

If you use `answer.php`, set:

- `OPENAI_API_KEY`: your OpenAI API key

Example (PowerShell):

```powershell
$env:OPENAI_API_KEY="YOUR_KEY_HERE"
php -S localhost:8000
```

## Security notes

- Do **not** hardcode API keys in the repo. This project reads `OPENAI_API_KEY` from the environment.
- `log.txt` is ignored via `.gitignore`.

