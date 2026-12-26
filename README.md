# akhil-ai-2.0
A full-stack AI chatbot powered by React, FastAPI, Supabase and OpenRouter.
# 🤖 Akhil AI 2.0

### Your AI-powered conversational workspace.

<p align="center">
  A full-stack AI chatbot application built with React, FastAPI, Supabase and OpenRouter.
  <br />
  Designed to provide an intuitive conversational experience with persistent chat history and secure user authentication.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Supabase-Database-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/OpenRouter-AI%20Integration-6467F2?style=for-the-badge" alt="OpenRouter" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Deployment%20Preparation-orange?style=flat-square" alt="Project status" />
  <img src="https://img.shields.io/badge/License-To%20Be%20Decided-lightgrey?style=flat-square" alt="License" />
</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Application Preview](#-application-preview)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Database Design](#-database-design)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Google Authentication Setup](#-google-authentication-setup)
- [AI Integration](#-ai-integration)
- [Security](#-security)
- [Deployment](#-deployment)
- [Current Limitations](#-current-limitations)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🌟 Overview

**Akhil AI 2.0** is a full-stack conversational AI web application that allows users to interact with an AI assistant through a clean, responsive interface.

Unlike a basic chatbot that only sends prompts to an AI API, Akhil AI 2.0 combines frontend development, backend API development, authentication, database management and AI integration into a single application.

The application uses:

- **React** for the user interface.
- **FastAPI** for backend services and API handling.
- **Supabase** for authentication and persistent PostgreSQL storage.
- **OpenRouter** for AI model access and free-model routing.

The goal is to build a practical AI application while exploring how modern full-stack systems communicate and work together.

### 🎯 Project Objectives

- Build a functional full-stack AI application.
- Implement secure user authentication.
- Store conversations persistently.
- Understand frontend-to-backend communication.
- Integrate external AI services through a backend.
- Create a responsive interface for multiple devices.
- Explore real-world application architecture.

---

## ✨ Features

### 💬 Conversational AI

- Ask questions and receive AI-generated responses.
- Supports general explanations, programming, mathematics and other text-based tasks.
- Markdown-formatted responses.
- Code blocks, headings, lists, tables and other supported Markdown elements.
- Conversation context supplied to the AI for follow-up questions.

### 🔐 Authentication

- Google Sign-In using Supabase Auth.
- Session management.
- User-specific application access.
- User profile information.
- Sign-out functionality.

### 🗂️ Conversation Management

- Create new conversations.
- Save conversations in PostgreSQL.
- View previous conversations.
- Switch between conversations.
- Retrieve previously stored messages.
- Maintain separate conversation histories for different users.

### 🎨 User Interface

- Dark-themed interface.
- Responsive layout.
- Collapsible conversation sidebar.
- Mobile-friendly navigation.
- Chat-style message presentation.
- Markdown rendering for AI responses.

### 🧠 AI Integration

- OpenRouter API integration.
- Free-model routing through `openrouter/free`.
- Backend-managed AI requests.
- Actual model information stored with assistant messages.
- Token usage information stored when supplied by the provider.

---

## 🖥️ Application Preview

> Screenshots will be added after the production interface is finalized.

| Application Screen | Preview |
|---|---|
| Authentication | Add login screenshot here |
| Main Chat Interface | Add chat screenshot here |
| Conversation Sidebar | Add sidebar screenshot here |
| Mobile Interface | Add mobile screenshot here |

To add screenshots, create a folder such as `docs/screenshots/` and place your images there. Then replace this section with:

```markdown
![Login Screen](docs/screenshots/login.png)
![Chat Interface](docs/screenshots/chat-interface.png)
![Mobile Interface](docs/screenshots/mobile.png)
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| JavaScript | Frontend application logic |
| CSS | Styling and responsive design |
| Vite | Frontend development and build tool |
| Python | Backend programming language |
| FastAPI | Backend API framework |
| Supabase Auth | Google authentication and sessions |
| PostgreSQL | Persistent database |
| Supabase | Database and authentication platform |
| OpenRouter | AI API and model routing |
| Git | Version control |
| GitHub | Source code hosting |

---

## 🏗️ System Architecture

Akhil AI 2.0 follows a frontend-backend-database architecture with an external AI service.

```mermaid
flowchart TD
    A["User / Browser"] --> B["React Frontend"]
    B --> C["Supabase Authentication"]
    B --> D["FastAPI Backend"]
    D --> E["Authentication Verification"]
    E --> F["Supabase PostgreSQL"]
    D --> G["OpenRouter API"]
    G --> H["AI Model"]
    H --> G
    G --> D
    D --> B
    B --> A
```

### Component Responsibilities

**1. React Frontend**

- Displays the application interface.
- Handles user interactions.
- Manages conversation state.
- Sends authenticated API requests.
- Displays AI responses.

**2. Supabase Authentication**

- Handles Google Sign-In.
- Manages user sessions.
- Provides access tokens for authenticated requests.

**3. FastAPI Backend**

- Validates authenticated requests.
- Handles chat and message operations.
- Communicates with PostgreSQL.
- Sends prompts to OpenRouter.
- Stores AI responses and relevant usage information.

**4. Supabase PostgreSQL**

- Stores user profiles.
- Stores conversations.
- Stores messages.
- Maintains relationships between users, chats and messages.

**5. OpenRouter**

- Provides access to AI models.
- Routes requests through the selected free-model routing option.
- Returns generated responses to the backend.

---

## 📁 Project Structure

```text
akhil-ai-2.0/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py
│   │   │   ├── chats.py
│   │   │   ├── dependencies.py
│   │   │   └── messages.py
│   │   │
│   │   ├── core/
│   │   │   └── config.py
│   │   │
│   │   ├── database/
│   │   │   └── supabase.py
│   │   │
│   │   ├── schemas/
│   │   │   └── message.py
│   │   │
│   │   ├── services/
│   │   │   └── ai_service.py
│   │   │
│   │   ├── __init__.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── lib/
│   │   │   └── supabase.js
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ How It Works

A typical conversation follows this workflow:

1. The user signs in through Google authentication.
2. Supabase authenticates the user and provides a session.
3. The React frontend obtains the user's access token.
4. The frontend sends the message and access token to FastAPI.
5. FastAPI validates the authenticated user.
6. The backend creates or identifies the conversation.
7. The user's message is stored in PostgreSQL.
8. Relevant conversation history is retrieved.
9. The backend sends the conversation context to OpenRouter.
10. OpenRouter routes the request to an available model.
11. The AI-generated response is returned to FastAPI.
12. The assistant response and available model usage information are stored in PostgreSQL.
13. The frontend displays the response.

---

## 🗄️ Database Design

The application uses Supabase PostgreSQL with three main tables.

### 1. `profiles`

Stores user profile information.

| Column | Description |
|---|---|
| `id` | User ID linked to Supabase Auth |
| `email` | User email |
| `full_name` | User's display name |
| `avatar_url` | Profile image URL |
| `created_at` | Creation timestamp |
| `updated_at` | Last update timestamp |

### 2. `chats`

Stores conversations.

| Column | Description |
|---|---|
| `id` | Unique conversation ID |
| `user_id` | Owner of the conversation |
| `title` | Conversation title |
| `created_at` | Creation timestamp |
| `updated_at` | Last update timestamp |

### 3. `messages`

Stores individual messages.

| Column | Description |
|---|---|
| `id` | Unique message ID |
| `chat_id` | Associated conversation |
| `role` | User or assistant |
| `content` | Message content |
| `model_used` | AI model identifier when available |
| `prompt_tokens` | Input token usage when available |
| `completion_tokens` | Output token usage when available |
| `created_at` | Message timestamp |

### Database Relationships

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : has
    AUTH_USERS ||--o{ CHATS : owns
    CHATS ||--o{ MESSAGES : contains

    PROFILES {
        uuid id
        string email
        string full_name
        string avatar_url
    }

    CHATS {
        uuid id
        uuid user_id
        string title
        timestamp created_at
        timestamp updated_at
    }

    MESSAGES {
        uuid id
        uuid chat_id
        string role
        text content
        string model_used
        integer prompt_tokens
        integer completion_tokens
    }
```

### Database Security

- Row Level Security (RLS) is enabled on the application tables.
- Users can access their own profiles.
- Users can manage their own conversations.
- Message access is restricted through ownership of the parent conversation.
- Foreign key relationships maintain data integrity.
- Deleting a conversation cascades to its associated messages.

---

## 🔌 API Reference

The backend exposes REST API endpoints through FastAPI.

Base URL during local development:

```text
http://127.0.0.1:8000
```

### Available Application Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/chats` | Retrieve the authenticated user's conversations |
| GET | `/api/v1/chats/{chat_id}/messages` | Retrieve messages from a conversation |
| POST | `/api/v1/messages` | Send a message and generate an AI response |

Authenticated requests use a Supabase access token:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Interactive API Documentation

FastAPI automatically provides Swagger documentation during local development.

```text
http://127.0.0.1:8000/docs
```

You can use this interface to inspect and test the available API endpoints.

---

## 🚀 Getting Started

Follow these instructions to run Akhil AI 2.0 locally.

### Prerequisites

Install the following:

- [Git](https://git-scm.com/)
- [Python](https://www.python.org/)
- [Node.js and npm](https://nodejs.org/)
- A [Supabase](https://supabase.com/) project
- An [OpenRouter](https://openrouter.ai/) API key
- A Google Cloud project for OAuth configuration

### 1. Clone the Repository

```bash
git clone https://github.com/vattikondaakhil369-dotcom/akhil-ai-2.0.git
```

Navigate into the project:

```bash
cd akhil-ai-2.0
```

### 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

On macOS/Linux:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory and configure the backend environment variables.

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file inside the `frontend` directory.

Configure the frontend environment variables.

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 4. Run Both Services

Keep both terminal sessions running:

| Service | Local URL |
|---|---|
| React Frontend | http://localhost:5173 |
| FastAPI Backend | http://127.0.0.1:8000 |
| Swagger Documentation | http://127.0.0.1:8000/docs |

Open the frontend URL in your browser.

---

## 🔑 Environment Variables

The application uses environment variables to configure external services and protect credentials.

### Backend Configuration

Create:

```text
backend/.env
```

Configure:

```env
OPENROUTER_API_KEY=your_openrouter_api_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Frontend Configuration

Create:

```text
frontend/.env.local
```

Configure:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key

VITE_API_URL=http://127.0.0.1:8000
```

> **Important:** Never commit `.env`, `.env.local`, API keys, database passwords or Supabase service-role credentials to GitHub. Keep privileged credentials exclusively on the backend. Frontend variables prefixed with `VITE_` are exposed to browser users and must never contain secrets.

---

## 🔐 Google Authentication Setup

Google authentication is implemented using Supabase Auth.

To configure it:

1. Create a project in Supabase.
2. Open the Authentication settings.
3. Enable the Google provider.
4. Create OAuth credentials in Google Cloud Console.
5. Configure the Google Client ID and Client Secret in Supabase.
6. Configure the authorized redirect URI provided by Supabase.
7. Add the appropriate local and production application URLs to the Supabase redirect allowlist.
8. Test Google Sign-In.

Useful resources:

- [Supabase Authentication Documentation](https://supabase.com/docs/guides/auth)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)

---

## 🤖 AI Integration

Akhil AI 2.0 uses OpenRouter to communicate with AI models.

The application currently uses:

```text
openrouter/free
```

This allows OpenRouter to route requests to eligible free models.

### AI Request Flow

```text
User Message
     |
     v
React Frontend
     |
     v
FastAPI Backend
     |
     v
OpenRouter API
     |
     v
Available Free Model
     |
     v
Generated Response
     |
     v
Supabase Database
     |
     v
React Frontend
```

### Important Information

- Free-model availability can change.
- Different requests may be routed to different models.
- Free providers may impose rate limits or temporary availability restrictions.
- Response speed depends on the selected provider and model.
- Free access is not guaranteed to remain available indefinitely.
- No unlimited usage or permanent free availability is promised.

Learn more:

[OpenRouter Documentation](https://openrouter.ai/docs)

---

## 🛡️ Security

Security is an important part of the application architecture.

Current security measures include:

- Supabase-based authentication.
- Backend authentication verification.
- User-specific database access.
- PostgreSQL Row Level Security.
- Protected environment variables.
- Backend-managed AI API requests.
- Foreign key constraints and cascading relationships.

### Security Recommendations

When deploying or contributing:

- Never expose the OpenRouter API key in frontend code.
- Never publish Supabase service-role credentials.
- Never commit real `.env` files.
- Configure production CORS origins instead of allowing unrestricted origins.
- Use HTTPS in production.
- Keep dependencies updated.
- Review database policies before making schema changes.

---

## 🌍 Deployment

The planned production deployment architecture is:

| Component | Planned Platform |
|---|---|
| Frontend | Netlify |
| Backend | Render |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |
| AI Integration | OpenRouter |

Production deployment requires:

1. Deploying the FastAPI backend.
2. Configuring backend environment variables.
3. Deploying the React frontend.
4. Setting the production backend URL.
5. Updating Supabase redirect URLs.
6. Configuring Google OAuth for the production domain.
7. Testing authentication and database access.
8. Testing AI requests from the live application.

> Deployment is not considered complete until the production application has been tested successfully.

---

## ⚠️ Current Limitations

Akhil AI 2.0 is actively being developed.

The current implementation does not yet include every planned chatbot feature.

| Feature | Status |
|---|---|
| Google Sign-In | Implemented |
| Persistent conversations | Implemented |
| Conversation switching | Implemented |
| AI text generation | Implemented |
| Markdown rendering | Implemented |
| Responsive interface | Implemented |
| Streaming responses | Planned |
| Stop generation | Planned |
| Regenerate response | Planned |
| Copy response and code | Planned |
| Conversation deletion UI | Planned |
| Conversation search | Planned |

Some functionality and deployment configuration may change as development continues.

---

## 🛣️ Future Improvements

The following improvements are planned for future versions:

- Real-time streaming AI responses.
- Stop and regenerate response functionality.
- Copy response and code actions.
- Conversation search and deletion.
- Improved error handling and provider fallback.
- More comprehensive automated tests.
- Production performance optimization.
- Additional AI model selection options, subject to availability and cost.

---

## 🤝 Contributing

Contributions, suggestions and bug reports are welcome.

If you want to contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a pull request describing your improvements.

Example:

```bash
git checkout -b feature/your-feature-name
```

Commit your changes:

```bash
git add .
git commit -m "Add: your feature description"
```

Push your branch:

```bash
git push origin feature/your-feature-name
```

Then open a pull request.

Please avoid submitting API keys, credentials or personal information.

---

## 👨‍💻 Author

**Vattikonda Sai Akhil**

B.Tech – Computer Science and Engineering

RVR & JC College of Engineering

- GitHub: [@vattikondaakhil369-dotcom](https://github.com/vattikondaakhil369-dotcom)
- LinkedIn: [Vattikonda Sai Akhil](https://www.linkedin.com/in/akhil-vattikonda/)

---

## ⭐ Support the Project

If you find Akhil AI 2.0 useful or interesting:

- Give the repository a ⭐ Star.
- Fork it and explore the implementation.
- Share suggestions and improvements.
- Contribute to making it better.

Your feedback and contributions are appreciated!

---

<p align="center">
  <strong>Akhil AI 2.0</strong>
  <br />
  Built to explore the intersection of full-stack development and artificial intelligence.
  <br /><br />
  Made with ❤️ by <a href="https://github.com/vattikondaakhil369-dotcom">Vattikonda Sai Akhil</a>
</p>
