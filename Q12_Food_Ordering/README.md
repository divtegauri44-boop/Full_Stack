# Food Ordering System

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
```

## Folders
- `frontend/` – HTML, CSS and JavaScript UI
- `backend/server.js` – Express REST API
- `database/models/Record.js` – Mongoose schema

## Practical note
Menu API gives sample menu; place order with POST /api/orders; history at /api/history.

This is a compact exam-practice starter. Use Thunder Client/Postman for API actions not exposed as buttons in the small UI.
