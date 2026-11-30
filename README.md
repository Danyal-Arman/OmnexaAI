# OmnexaAI

OmnexaAI is a full-stack, AI-powered chat application organized as a React frontend and a Node.js microservices backend.

> Status: Early-stage project. Core structure is in place, and features are under active development.

## Features

- AI chat interface with Markdown and GitHub-flavored Markdown support
- Reusable React chat components and artifact display
- Redux Toolkit state management
- Firebase integration
- Axios-based API communication
- Separate authentication, chat, and agent backend services
- API gateway with middleware and utility layers
- Redis-backed infrastructure support via Docker Compose

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Redux Toolkit and React Redux
- Tailwind CSS
- Axios
- Firebase
- React Markdown and remark-gfm

### Backend

- Node.js
- TypeScript
- Express-based API gateway
- Microservice-oriented structure
- Redis
- Docker Compose

## Repository Structure

```text
OmnexaAI/
├── frontend/
│   ├── public/
│   ├── redux/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   └── pages/
│   └── utils/
└── backend/
    ├── gateway/
    ├── services/
    │   ├── agent/
    │   ├── auth/
    │   └── chat/
    └── shared/
```

## Prerequisites

- Node.js 20 or newer
- npm
- Docker and Docker Compose
- A Firebase project, if using Firebase-backed features
- Environment variables for the services you run

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Danyal-Arman/OmnexaAI.git
cd OmnexaAI
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL in the terminal, normally `http://localhost:5173`.

### 3. Start Redis infrastructure

From the `backend` directory:

```bash
cd ../backend
docker compose up -d
```

### 4. Run backend services

Run each backend package or service according to its local package scripts. Some services may be under active development and may require additional environment configuration.

## Available Frontend Commands

Run these from the `frontend` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Development Notes

- Frontend source code is located in `frontend/src`.
- Shared Redux state lives in `frontend/redux`.
- The backend API gateway is located in `backend/gateway`.
- Domain services are separated under `backend/services`.
- Configuration and secrets should be stored in environment variables and excluded from Git.

## Roadmap

- Complete authentication flows
- Expand the chat and agent services
- Document service APIs and environment variables
- Add automated tests and CI workflows
- Improve Docker Compose orchestration
- Add deployment configuration

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and run frontend checks:

   ```bash
   cd frontend
   npm run lint
   npm run build
   ```

4. Commit and push your branch.
5. Open a pull request describing your changes.

## License

No license has been selected yet. If you plan to reuse or distribute this project, please confirm the licensing terms with the repository owner.
