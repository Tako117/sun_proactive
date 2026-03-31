# Sun Proactive Backend

Production-style FastAPI backend for an AI marketplace focused on social volunteer tasks.

## 1) High-level architecture

### Core services
- **FastAPI API layer**: exposes REST endpoints for users, volunteers, tasks, AI interview, RAG chat, matching, and image verification.
- **PostgreSQL + pgvector**: stores operational data plus vector embeddings for semantic retrieval and matching.
- **OpenAI service layer**: handles structured outputs, embeddings, LLM reasoning, and vision verification.
- **Celery + Redis**: runs the AI Manager periodically to detect understaffed tasks and simulate volunteer outreach.
- **Local file storage**: stores uploaded proof images; easily replaceable with S3-compatible storage.

### AI flows
1. **AI Interviewer**
   - Organizer sends a loose brief.
   - LLM asks only the missing follow-up questions.
   - Final task object is generated with strict structured JSON.

2. **Volunteer Embeddings**
   - Volunteer profile text is embedded into a vector.
   - Used later for semantic matching against task vectors.

3. **RAG Consultant**
   - Task description is chunked.
   - Chunks are embedded and stored.
   - User question is embedded and matched against task chunks.
   - Final answer is generated only from retrieved chunks.
   - If not stated in the chunks, the answer becomes: **"The organizer did not specify this."**

4. **Semantic Matching**
   - Task and volunteer profiles are embedded in the same vector space.
   - Cosine similarity estimates semantic closeness.
   - An LLM then turns the numerical match into a human-readable explanation.

5. **AI Manager**
   - Background worker runs on a schedule.
   - Finds tasks starting within 24 hours.
   - If volunteer count is too low, computes top matches and simulates notifications.

6. **Image Verification**
   - Volunteer uploads an image.
   - Vision model compares the image against task expectations.
   - Returns approved/rejected + explanation.

---

## 2) Folder structure

```text
sun_proactive_backend/
├── app/
│   ├── core/
│   │   ├── config.py
│   │   └── logging.py
│   ├── db/
│   │   ├── base.py
│   │   ├── init_db.py
│   │   └── session.py
│   ├── models/
│   │   ├── embedding_record.py
│   │   ├── match.py
│   │   ├── task.py
│   │   ├── task_chunk.py
│   │   ├── user.py
│   │   └── volunteer.py
│   ├── routers/
│   │   ├── chat.py
│   │   ├── health.py
│   │   ├── images.py
│   │   ├── matches.py
│   │   ├── tasks.py
│   │   ├── users.py
│   │   └── volunteers.py
│   ├── schemas/
│   │   ├── chat.py
│   │   ├── common.py
│   │   ├── image.py
│   │   ├── match.py
│   │   ├── task.py
│   │   ├── user.py
│   │   └── volunteer.py
│   ├── services/
│   │   ├── chunking_service.py
│   │   ├── embedding_service.py
│   │   ├── file_service.py
│   │   ├── interviewer_service.py
│   │   ├── matching_service.py
│   │   ├── openai_client.py
│   │   ├── rag_service.py
│   │   ├── task_service.py
│   │   ├── vision_service.py
│   │   └── volunteer_service.py
│   ├── tasks/
│   │   ├── celery_app.py
│   │   └── manager.py
│   ├── utils/
│   │   └── math_utils.py
│   └── main.py
├── .env.example
├── docker-compose.yml
├── README.md
└── requirements.txt
```

---

## 3) Step-by-step implementation

### Step 1: Boot the platform dependencies
Use Docker Compose to run PostgreSQL with pgvector and Redis.

### Step 2: Configure environment variables
Copy `.env.example` to `.env` and add your OpenAI API key.

### Step 3: Start the API
FastAPI starts, ensures the `vector` extension exists, and creates tables.

### Step 4: Create users and volunteer profiles
Store volunteer profile text and generate embeddings.

### Step 5: Run AI interviewer flow for task creation
- `POST /api/v1/tasks/interview/questions`
- `POST /api/v1/tasks/interview/preview`
- `POST /api/v1/tasks`

### Step 6: Ask RAG questions about a task
- `POST /api/v1/tasks/{task_id}/chat`

### Step 7: Generate semantic matches
- `POST /api/v1/matches/tasks/{task_id}`

### Step 8: Verify uploaded volunteer image
- `POST /api/v1/tasks/{task_id}/images/verify`

### Step 9: Run background manager
Celery beat schedules the manager task every 15 minutes.

---

## 4) API design

### Users
- `POST /api/v1/users`

### Volunteer profile
- `POST /api/v1/volunteers`

### Task creation / AI interviewer
- `POST /api/v1/tasks/interview/questions`
- `POST /api/v1/tasks/interview/preview`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/{task_id}`

### RAG chat
- `POST /api/v1/tasks/{task_id}/chat`

### Matching
- `POST /api/v1/matches/tasks/{task_id}`

### Image verification
- `POST /api/v1/tasks/{task_id}/images/verify`

---

## 5) Database design

### `users`
- id
- email
- full_name
- role
- created_at

### `volunteers`
- id
- user_id
- bio
- skills[]
- interests[]
- experience
- embedding (pgvector)
- created_at
- updated_at

### `tasks`
- id
- organizer_id
- title
- description
- date
- location
- required_skills[]
- soft_skills[]
- volunteers_needed
- current_volunteers
- raw_brief
- embedding (pgvector)
- created_at

### `task_chunks`
- id
- task_id
- chunk_index
- content
- embedding (pgvector)

### `matches`
- id
- task_id
- volunteer_id
- score
- explanation
- created_at

### `embeddings`
- id
- owner_type
- owner_id
- model_name
- created_at

---

## 6) Why embeddings are used

Embeddings turn natural language into numerical vectors that preserve semantic meaning.
That matters here because exact keyword matching is too weak for volunteer marketplaces.

Examples:
- "community outreach" can still match "public engagement"
- "social media management" can still match "Instagram campaign support"

This enables:
- **semantic volunteer-to-task matching**
- **retrieval for task Q&A**
- **more robust ranking than keyword filters**

---

## 7) How RAG works here

This implementation uses **task-only RAG**.
That means the volunteer can ask questions about a task, but the model is only allowed to answer from the task description chunks stored in the database.

Pipeline:
1. Task description is chunked.
2. Each chunk gets an embedding.
3. User question gets an embedding.
4. pgvector finds the nearest chunks via cosine distance.
5. LLM receives only those chunks as context.
6. If the answer is absent from context, it replies:
   **The organizer did not specify this.**

This prevents hallucination and keeps answers grounded in organizer-provided information.

---

## 8) How cosine similarity works

Cosine similarity compares the angle between two vectors.
- closer to **1.0** = highly aligned semantics
- closer to **0.0** = weak relationship
- negative values = opposing direction

In this app:
- one vector = volunteer profile meaning
- another vector = task meaning

We use cosine similarity because vector magnitude matters less than directional similarity for semantic text embeddings.

---

## 9) Local run instructions

### Prerequisites
- Python 3.11+
- Docker + Docker Compose
- OpenAI API key

### Start infrastructure
```bash
docker compose up -d
```

### Create virtualenv and install dependencies
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Configure env
```bash
cp .env.example .env
```
Then edit `.env`.

### Start API
```bash
uvicorn app.main:app --reload
```

### Start Celery worker
```bash
celery -A app.tasks.celery_app.celery_app worker --loglevel=info
```

### Start Celery beat scheduler
```bash
celery -A app.tasks.celery_app.celery_app beat --loglevel=info
```

---

## 10) Example requests

### Create organizer
```bash
curl -X POST http://localhost:8000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "organizer@example.com",
    "full_name": "Olivia Organizer",
    "role": "organizer"
  }'
```

### Ask AI interviewer for follow-up questions
```bash
curl -X POST http://localhost:8000/api/v1/tasks/interview/questions \
  -H "Content-Type: application/json" \
  -d '{
    "raw_brief": "We need volunteers for a park cleanup.",
    "answers": {}
  }'
```

### Preview structured task JSON
```bash
curl -X POST http://localhost:8000/api/v1/tasks/interview/preview \
  -H "Content-Type: application/json" \
  -d '{
    "raw_brief": "We need volunteers for a park cleanup.",
    "answers": {
      "When is the event?": "April 2, 2026 at 9:00 AM",
      "Where will it happen?": "Central Park, Almaty",
      "How many volunteers do you need?": "20",
      "What skills are useful?": "trash collection, coordination, communication"
    }
  }'
```

### Persist task
```bash
curl -X POST http://localhost:8000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "organizer_id": 1,
    "raw_brief": "We need volunteers for a park cleanup.",
    "answers": {
      "When is the event?": "April 2, 2026 at 9:00 AM",
      "Where will it happen?": "Central Park, Almaty",
      "How many volunteers do you need?": "20",
      "What skills are useful?": "trash collection, coordination, communication"
    }
  }'
```

### Create volunteer profile
```bash
curl -X POST http://localhost:8000/api/v1/volunteers \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 2,
    "bio": "Community volunteer with event support experience.",
    "skills": ["coordination", "communication", "social media"],
    "interests": ["environment", "community service"],
    "experience": "Helped run three local cleanup campaigns and a school donation drive."
  }'
```

### Ask RAG question
```bash
curl -X POST http://localhost:8000/api/v1/tasks/1/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "Will gloves be provided?"}'
```

### Generate matches
```bash
curl -X POST http://localhost:8000/api/v1/matches/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"task_id": 1, "top_k": 5}'
```

### Verify image
```bash
curl -X POST http://localhost:8000/api/v1/tasks/1/images/verify \
  -F "file=@./example.jpg"
```

---

## 11) Production notes

For a real deployment, the next upgrades would be:
- replace startup `create_all()` with Alembic migrations
- move local files to S3-compatible object storage
- add JWT auth + RBAC
- add rate limiting and request tracing
- add caching for common retrievals
- store notifications in a dedicated outbox table
- add observability (Prometheus/OpenTelemetry)
- add retry policies and dead-letter queues for Celery
- add moderation / abuse checks for user-generated content
