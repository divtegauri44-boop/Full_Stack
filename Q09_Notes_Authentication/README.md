# Notes/Blog with Authentication

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally (or change MONGO_URI in `.env`)
- VS Code

## Install and run
Open this question folder in VS Code. In its terminal:

```bash
npm install
copy .env.example .env
npm start
```

Then open `frontend/index.html` in a browser (Live Server extension recommended).

## Packages
```bash
npm install express mongoose cors dotenv
npm install bcryptjs jsonwebtoken
```

## Folders
- `frontend/` – HTML, CSS and JavaScript UI
- `backend/server.js` – Express REST API
- `database/models/Record.js` – Mongoose schema

## Practical note
Sign up and login first. Copy token into Authorization as Bearer token; notes are private to logged-in user.

This is a compact exam-practice starter. Use Thunder Client/Postman for API actions not exposed as buttons in the small UI.
