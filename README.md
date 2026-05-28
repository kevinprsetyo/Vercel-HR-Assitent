# HireMind AI

HireMind AI is a fullstack AI HR interview platform built with Next.js 15, TypeScript, TailwindCSS, shadcn-style UI primitives, Framer Motion, LangChain, Ollama Cloud, local persisted vector storage in `./chroma_db`, HuggingFace embeddings, and `pdf-parse`.

## What It Does

- collects candidate profile data
- uploads and parses CV PDFs
- chunks and embeds CV content for RAG
- generates technical interview questions with Ollama Cloud
- runs an interactive interview simulation
- evaluates the candidate and exports a PDF report

## Stack

### Frontend

- Next.js 15 App Router
- React
- TypeScript
- TailwindCSS
- Radix-based reusable UI components
- Framer Motion

### Backend

- Next.js Route Handlers
- LangChain prompt templates and text splitters
- LangChain with Ollama Cloud via OpenAI-compatible endpoint

### AI and Retrieval

- Ollama Cloud model
- local persisted vector storage in `./chroma_db`
- HuggingFace `all-MiniLM-L6-v2`
- `pdf-parse`

## Project Structure

```txt
app/
  page.tsx
  interview/
    setup/
    chat/
  result/
  api/

components/
lib/
types/
hooks/
styles/
public/
```

## Environment Variables

Create `.env.local` based on `.env.example`.

```env
OLLAMA_API_KEY=your_ollama_api_key
OLLAMA_BASE_URL=https://ollama.com/v1
OLLAMA_MODEL=gpt-oss:120b
NEXT_PUBLIC_APP_NAME=HireMind AI
EMBEDDING_MODEL=Xenova/all-MiniLM-L6-v2
```

Notes:

- `OLLAMA_API_KEY` must stay server-side.
- `NEXT_PUBLIC_APP_NAME` is safe for the client.
- vector data is persisted locally under `./chroma_db`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create local env file:

```bash
copy .env.example .env.local
```

3. Fill `.env.local` with your Ollama Cloud API key.

4. Start development server:

```bash
npm run dev
```

5. Open:

```bash
http://localhost:3000
```

## RAG Flow

```txt
CV PDF
  -> Text Extraction
  -> Chunking
  -> Embedding Generation
  -> Local Persisted Vector Store
  -> Retriever
  -> Ollama Prompt Context
  -> AI Interview Response
```

## API Routes

### `POST /api/upload`

- accepts multipart form data
- validates PDF type and 20MB max size
- extracts CV text with `pdf-parse`
- stores chunk embeddings locally in `./chroma_db`

### `POST /api/interview/start`

- accepts candidate data and optional CV context
- generates the first interview question

### `POST /api/interview/chat`

- accepts chat history, latest answer, and candidate profile
- returns next question, scores, summary, and stop condition

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

### Vercel

1. Push the repo to GitHub.
2. Import the project into Vercel.
3. Add environment variables:
   - `OLLAMA_API_KEY`
   - `OLLAMA_BASE_URL`
   - `OLLAMA_MODEL`
   - `NEXT_PUBLIC_APP_NAME`
   - `EMBEDDING_MODEL`
4. Deploy.

Important:

- Vercel uses ephemeral filesystem, so locally persisted vectors in `./chroma_db` are not durable across deployments and cold starts.
- This setup is excellent for local development and demos.
- For stable production persistence on Vercel, you would want a real persistent vector database or a custom storage layer.

## Security

- validates PDF uploads
- validates and trims candidate input with Zod
- keeps Ollama API key on the server
- avoids exposing backend secrets to the browser

## Notes

- first embedding run can take longer because HuggingFace model assets may need initialization
- vector data is persisted locally in the `chroma_db` folder
- current Chroma TypeScript tooling is server-oriented, so this project uses local persisted storage to keep the no-Docker, no-external-server workflow practical
