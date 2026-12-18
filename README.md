<div align="center">

# 💬 AI-Powered Evangadi Forum Project

**A calm place for technical Q&A. Learn together, ask with context.**

A full-stack forum where students ask questions, share answers, search by meaning,<br/>
and chat with their own course PDFs, powered by Google Gemini.

[![Live Demo](https://img.shields.io/badge/Live_Demo-evangadi--qa--forum.vercel.app-F97316?style=for-the-badge)](https://evangadi-qa-forum.vercel.app/)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL_8-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](LICENSE)

[Features](#-features) · [Screenshots](#-screenshots) · [Architecture](#-architecture) · [Getting Started](#-getting-started) · [Configuration](#-configuration) · [API](#-api-reference) · [Contributing](#-contributing) · [License](#-license)

</div>

---

## ✨ Features

### 🤖 AI assistance

| Feature | What it does |
| --- | --- |
| **Semantic search** | Finds questions by meaning, not just matching words, and shows a match score |
| **Related questions** | Shows similar discussions beside each question |
| **Duplicate detection** | Warns you about very similar questions before you post, so you can read those first or post anyway |
| **AI suggestions** | Reviews your title and question before you post, then gives 3 to 5 tips to improve them |
| **Answer-fit check** | Rates a draft answer as strong, partial, or weak, with a short note on how well it addresses the question |
| **Chat with PDFs (RAG)** | Answers questions from your uploaded documents, with numbered citations |

### 👥 Community

- Markdown in questions and answers, including code blocks, links, and lists, with a formatting toolbar
- Editing and deletion of your own posts
- Upvotes and downvotes on questions and answers
- Bookmarks for saving questions
- In-app notifications when someone answers your question
- Automatic flagging of heavily downvoted content, with an admin review queue

### 🔐 Accounts and experience

- Email/password and Google sign-in, with JWT sessions
- Password reset through one-time email links that expire after 60 minutes
- Profile management with avatars and contribution stats
- Light and dark themes

## 📸 Screenshots

<table>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/screenshots/landing.png" alt="Landing page with the headline A calm place for technical Q&amp;A and a feature summary" /><br/>
      <strong>Landing page</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/sign-in.png" alt="Sign-in page with email and password fields, Google sign-in, and a forgot password link" /><br/>
      <strong>Sign in with email or Google</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/create-account.png" alt="Create an account page with name, email, and password fields" /><br/>
      <strong>Create an account</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/home-light.png" alt="Forum home in light mode with shortcuts and question stats" /><br/>
      <strong>Home, light theme</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/home-dark.png" alt="Forum home in dark mode" /><br/>
      <strong>Home, dark theme</strong>
    </td>
  </tr>
</table>

### AI features

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/semantic-search.png" alt="AI search finding a useEffect question from a differently worded query, with a 78% match" /><br/>
      <strong>Semantic search with match score</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/ai-suggestions.png" alt="AI Draft Coach showing four tips for improving a question draft" /><br/>
      <strong>AI suggestions before posting</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/knowledge-base.png" alt="Private PDF library with an uploaded PDF open in the reader" /><br/>
      <strong>Knowledge base with PDF reader</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/pdf-answer.png" alt="AI answer to a question about an uploaded PDF, with numbered citations" /><br/>
      <strong>PDF answer with citations</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/answer-fit-weak.png" alt="Answer fit check rating an off-topic draft as weak" /><br/>
      <strong>Answer fit: off-topic draft</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/answer-fit-strong.png" alt="Answer fit check rating a relevant draft as strong" /><br/>
      <strong>Answer fit: relevant draft</strong>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img width="50%" src="docs/screenshots/duplicate-detection.png" alt="Similar question found panel showing a 91% similar question" /><br/>
      <strong>Duplicate detection</strong>
    </td>
  </tr>
</table>

### Questions, account, and moderation

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/markdown-editor.png" alt="Question editor with Markdown text and a formatting toolbar" /><br/>
      <strong>Writing in Markdown</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/question-markdown.png" alt="Published question with rendered headings, list, code, and link" /><br/>
      <strong>The published question</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/saved-questions.png" alt="Saved questions page with one bookmarked question" /><br/>
      <strong>Saved questions</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/profile.png" alt="Profile page with avatar, contribution stats, and account details" /><br/>
      <strong>Profile settings</strong>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img width="50%" src="docs/screenshots/admin-moderation.png" alt="Admin moderation queue showing a flagged question with Dismiss and Remove buttons" /><br/>
      <strong>Admin moderation queue</strong>
    </td>
  </tr>
</table>

## 🏗 Architecture

```mermaid
flowchart LR
    U([User]) --> FE["React + Vite<br/>frontend"]
    FE -->|"REST + JWT"| API["Express API"]
    FE -.->|"ID token"| GID["Google Identity"]
    API --> DB[("MySQL<br/>data + embeddings")]
    API --> FS[["Disk<br/>PDFs + avatars"]]
    API --> AI["Google Gemini<br/>embeddings + text"]
    API --> MAIL["SMTP<br/>password reset"]
```

**How PDF chat works**

```mermaid
flowchart LR
    A["Upload PDF"] --> B["Extract text"] --> C["Split into<br/>overlapping chunks"] --> D["Embed and store"]
    Q["Ask a question"] --> E["Embed query"] --> F["Rank chunks by<br/>cosine similarity"]
    D --> F --> G["Gemini answers<br/>with citations"]
```

Embeddings are stored as JSON in MySQL and compared in the API, so no separate vector database is needed.

### Tech stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, React Router 7, Axios, Framer Motion, CSS Modules, Lucide |
| **Backend** | Node.js (ES modules), Express 5, express-validator, Multer, Nodemailer |
| **Database** | MySQL with `mysql2` |
| **AI** | Google Gemini via `@google/genai`, `pdf-parse` |
| **Authentication** | JSON Web Tokens, bcrypt, Google Identity Services |
| **Testing** | Node.js test runner, Vitest, React Testing Library |

### Project structure

```text
AI-powered-forum-project/
├── backend/
│   ├── index.js            # Server entry point
│   ├── db/                 # Connection pool, schema, and migrations
│   ├── docs/               # Feature documentation
│   └── src/
│       ├── api/            # One folder per feature: routes, controller, service, validations
│       ├── middleware/     # Authentication, admin guard, validation, errors
│       └── utils/          # Shared error classes
└── frontend/
    └── src/
        ├── components/     # Layout, navigation, notifications, theme toggle
        ├── contexts/       # Authentication state
        ├── pages/          # Route-level screens
        └── services/       # API clients
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 22.13+ (or 24+) and npm
- **MySQL** 8.0+
- A **[Gemini API key](https://aistudio.google.com/apikey)** for the AI features
- *Optional:* a Google OAuth client ID for Google sign-in, and SMTP credentials for password reset

### 1. Clone and install

```bash
git clone https://github.com/suyamode/AI-powered-forum-project.git
cd AI-powered-forum-project

npm install --prefix backend
npm install --prefix frontend
```

### 2. Create the database

> [!WARNING]
> `schema.sql` and some migrations drop existing tables. Run these commands only on a new database.

```bash
mysql -u root -p -e "CREATE DATABASE evangadi_forum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

cd backend/db
cat schema.sql \
    migrations/001_create_notifications.sql \
    migrations/002_voting_flag_schema.sql \
    migrations/003_bookmark_schema.sql \
    migrations/004_password_reset_tokens.sql \
  | mysql -u root -p evangadi_forum
cd ../..
```

Skip `004_user_avatar_schema.sql` on a new database. Its column is already in `schema.sql`, so it is only for upgrading older databases.

### 3. Configure the environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Fill in your database credentials, `JWT_SECRET`, and `GEMINI_API_KEY`. See [Configuration](#-configuration) for the details.

### 4. Run the app

Use two terminals:

```bash
npm run dev --prefix backend     # http://localhost:3777
```

```bash
npm run dev --prefix frontend    # http://localhost:5173
```

Open <http://localhost:5173> and create an account. To check the API, visit <http://localhost:3777/health>.

### 5. Create an admin (optional)

Register normally, then promote the account in MySQL:

```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

Sign in again to open the review queue at `/admin/moderation`.

## ⚙ Configuration

### Backend (`backend/.env`)

| Variable | Required | Description |
| --- | :---: | --- |
| `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME` | ✅ | MySQL connection |
| `JWT_SECRET` | ✅ | Long random string used to sign tokens |
| `JWT_EXPIRES_IN` | | Token lifetime, such as `1d` |
| `PORT` | | API port (default `3777`) |
| `GEMINI_API_KEY` | For AI | Google Gemini API key |
| `GEMINI_EMBEDDING_MODEL` | | Embedding model (default `gemini-embedding-001`) |
| `GEMINI_TEXT_MODEL` | For AI | Text model; keep the value from `.env.example` |
| `GOOGLE_CLIENT_ID` | For Google sign-in | Must match the frontend value |
| `FRONTEND_URL` | For password reset | Base URL used in reset links |
| `CORS_ORIGINS` | | Additional allowed frontend origins, comma-separated |
| `SMTP_*`, `MAIL_FROM` | For password reset | Mail server settings |
| `FLAG_SCORE_THRESHOLD` | | Score at which content is flagged (default `-5`) |
| `RECOMMEND_*`, `RAG_*` | | Search and PDF tuning, documented in `.env.example` |

### Frontend (`frontend/.env`)

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Backend URL (default `http://localhost:3777`) |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth web client ID; must match the backend |

> [!NOTE]
> Allowed CORS origins are set in `backend/index.js`. Add your own domain there before deploying.

## 📡 API Reference

All routes start with `/api`. Except for the routes marked 🌐, they require an `Authorization: Bearer <token>` header.

<details>
<summary><strong>Authentication and users</strong></summary>

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/register` 🌐 | Create an account |
| `POST` | `/auth/login` 🌐 | Sign in |
| `POST` | `/auth/google` 🌐 | Sign in with a Google ID token |
| `POST` | `/auth/forgot-password` 🌐 | Request a reset link |
| `POST` | `/auth/reset-password` 🌐 | Set a new password |
| `GET` `PATCH` | `/users/me` | View or update your profile |
| `PATCH` | `/users/me/password` | Change your password |
| `POST` `DELETE` | `/users/me/avatar` | Upload or remove your avatar |
| `GET` | `/users/:userId/avatar` 🌐 | Get a user's avatar |

</details>

<details>
<summary><strong>Questions and answers</strong></summary>

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` `POST` | `/questions` | List (`?search=`, `?mine=true`) or create questions |
| `GET` | `/questions/search` | Semantic search |
| `POST` | `/questions/draft-coach` | Get AI tips for a draft |
| `GET` `PUT` `DELETE` | `/questions/:questionHash` | View, update, or delete a question |
| `GET` | `/questions/:questionHash/similar` | Get similar questions |
| `POST` | `/questions/:questionHash/vote` | Vote on a question |
| `POST` | `/questions/:questionHash/answer-fit` | Check a draft answer with AI |
| `POST` | `/answers` | Post an answer |
| `PUT` `DELETE` | `/answers/:id` | Update or delete an answer |
| `POST` | `/answers/:answerId/vote` | Vote on an answer |

</details>

<details>
<summary><strong>Documents (RAG)</strong></summary>

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` `POST` | `/rag/documents` | List documents or upload a PDF |
| `GET` `DELETE` | `/rag/documents/:documentId` | View details or delete a document |
| `GET` | `/rag/documents/:documentId/file` | Get the original PDF |
| `GET` | `/rag/documents/:documentId/search` | Search within a document |
| `POST` | `/rag/documents/:documentId/query` | Ask a question and get a cited answer |

</details>

<details>
<summary><strong>Bookmarks, notifications, and moderation</strong></summary>

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` `POST` | `/bookmarks` | List bookmarks or toggle one |
| `GET` | `/notifications` | List notifications |
| `GET` | `/notifications/unread-count` | Get the unread count |
| `PATCH` | `/notifications/read-all` | Mark all as read |
| `PATCH` | `/notifications/:id/read` | Mark one as read |
| `GET` | `/admin/flags` | List flagged content (admin only) |
| `PUT` | `/admin/flags/:flagId` | Dismiss a flag or remove the content (admin only) |

</details>

For more detail, see the feature guides in [`backend/docs`](backend/docs).

## 🧪 Scripts

| Command | Backend | Frontend |
| --- | --- | --- |
| `npm run dev` | Start with auto-reload | Start the Vite dev server |
| `npm test` | Run the Node.js tests | Run the Vitest tests |
| `npm start` | Start for production | – |
| `npm run build` | – | Build to `dist/` |
| `npm run preview` | – | Preview the production build |
| `npm run lint` | – | Run ESLint |

## 🤝 Contributing

1. Create a branch from `main`: `git checkout -b feature/your-feature`
2. Make your changes and run the tests
3. Push the branch and open a pull request describing what changed and why

Please never commit `.env` files or API keys.

## 👩‍💻 Contributors

A group project built by students of the Evangadi bootcamp.

<a href="https://github.com/suyamode/AI-powered-forum-project/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=suyamode/AI-powered-forum-project" alt="Project contributors" />
</a>

## 📄 License

This project is free to use, modify, and share under the [MIT License](LICENSE).

---

<div align="center">

**[Live demo](https://evangadi-qa-forum.vercel.app/)** · **[Report a bug](https://github.com/suyamode/AI-powered-forum-project/issues)**

If this project helped you, consider giving it a ⭐

</div>
