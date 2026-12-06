# 💬 My Chat - a ChatGPT-style website

A website for a continuous conversation with an AI chat. The chat answers in the context of the whole conversation, and every conversation is saved in the database.

**GitHub:** https://github.com/josigmx/chat-project

Developer: **Yusef Abusalah** · Full Stack Developer AI course (FS45800), John Bryce · 2026

## Technologies

- **Backend:** Python, Flask (REST API), OpenAI API
- **Frontend:** React, TypeScript, Vite, React Router (SPA)
- **Database:** MySQL

## Run

**1. Database** (MySQL in Docker, port 3307 - the tables are created on the first start):

```bash
cd Backend
docker compose up -d
```

Or import `Database/chat_db.sql` into any MySQL server.

**2. Backend** (http://localhost:5002):

```bash
cd Backend
python3 -m venv env
source env/bin/activate
pip install -r requirements.txt
cp env.example.txt .env        # then put your API key in OPENAI_API_KEY
python app.py
```

**3. Frontend** (http://localhost:5173):

```bash
cd Frontend
npm install
npm run dev
```

## Pages

| Page | What it does |
|---|---|
| Home | The chat: write a message, get an answer, continue the same conversation · "New conversation" button |
| About | Details about the system and the developer |

## API

| Method | Route | What it does |
|---|---|---|
| POST | `/api/conversations` | Opens a new conversation, returns its id |
| POST | `/api/conversations/<id>/messages` | Saves the user's message, asks the AI with the whole conversation, saves and returns the answer |
| GET | `/api/conversations/<id>/messages` | All the messages of one conversation |

The AI is called only from the server. The API key is in `Backend/.env`, which is not uploaded to GitHub (`.gitignore`).

**Postman:** `Backend/Chat-API.postman_collection.json`

## Database

| Table | Columns |
|---|---|
| `conversations` | `conversation_id` (unique id of a conversation), `created_at` |
| `messages` | `message_id`, `conversation_id` (which conversation), `role` (`user` or `assistant` - who said it), `content`, `created_at` |

## Folders

```
Database/   MySQL export (chat_db.sql)
Backend/    Flask server, requirements.txt, Postman collection
Frontend/   React app
```
