# Sales Assistant

A sales CRM app to track client profiles, preferences, and suggest next steps.

## Project Structure

```
sales-assistant/
├── frontend/                        # React + TypeScript (Vite)
│   └── src/
│       ├── features/                # Feature-based folders
│       ├── services/                # API communication layer
│       ├── shared/                  # Cross-feature code
│       ├── App.tsx                  # Layout shell + routing
│       └── main.tsx                 # Entry point (don't touch)
│
├── backend/                         # FastAPI + Python
│   └── app/
│       ├── main.py                  # App factory, CORS, routers
│       ├── config.py                # Settings from .env
│       ├── dependencies.py          # Shared Depends() functions
│       ├── schemas/                 # Pydantic request/response models
│       ├── models/                  # Database/ORM models (when added)
│       ├── routes/                  # API endpoint handlers
│       └── services/                # Business logic
```

---

## Frontend Reference

### Where does this code go?

| I'm building...                        | It goes in...                          |
|----------------------------------------|----------------------------------------|
| A page/view component                  | `features/<feature>/PageName.tsx`      |
| A UI component for one feature         | `features/<feature>/ComponentName.tsx` |
| A UI component used across features    | `shared/components/ComponentName.tsx`  |
| A hook for one feature                 | `features/<feature>/useHookName.ts`    |
| A hook used across features            | `shared/hooks/useHookName.ts`          |
| TypeScript interfaces/types            | `shared/types/index.ts`               |
| A pure helper function                 | `shared/utils/fileName.ts`            |
| An API call                            | `services/featureService.ts`          |
| The base HTTP client                   | `services/api.ts`                     |

### File Naming

| Type               | Convention    | Example                |
|--------------------|---------------|------------------------|
| Component file     | PascalCase    | `CustomerCard.tsx`     |
| Hook file          | camelCase     | `useCustomers.ts`      |
| Util/service file  | camelCase     | `customerService.ts`   |
| Type file          | camelCase     | `index.ts`             |
| Folder             | kebab-case    | `customer-detail/`     |

### File Extensions

- `.tsx` — file returns JSX (components)
- `.ts` — everything else (hooks, types, utils, services)

### Layer Architecture

```
Component        — renders UI, handles user interaction
  calls
Custom Hook      — manages React state (useState, useEffect, useReducer)
  calls
Service          — async functions that make HTTP requests
  calls
API Client       — base fetch wrapper with config (base URL, headers)
```

Each layer only calls the one below it. Never skip a layer.

### State Rules

1. Start with local state (useState/useReducer)
2. Lift to parent only when a sibling needs it
3. Use Context only when prop drilling goes 3+ levels deep
4. Derived values should be computed, not stored in state
5. useReducer when state has multiple related actions
6. useState for simple independent values

### Component Rules

- One component per file
- Type props with `interface`, destructure in function signature
- Keep components under 150 lines — split if larger
- Event handlers: `handleClick`, `handleSubmit`, `handleChange`
- Boolean state/props: `isLoading`, `hasError`, `shouldRefresh`

### Hook Rules

- Never call hooks conditionally or in loops
- One concern per hook
- Extract to custom hook when logic exceeds ~15 lines or is reused
- Always specify useEffect dependency arrays
- Clean up subscriptions/timers in useEffect return

### TypeScript Rules

- Never use `any` — use `unknown` and narrow, or generics
- Type event handlers: `React.ChangeEvent<HTMLInputElement>`
- Let TS infer simple types, be explicit for complex ones
- Use `Omit`, `Pick`, `Partial` to derive types, don't duplicate

---

## Backend Reference

### Where does this code go?

| I'm building...                        | It goes in...                          |
|----------------------------------------|----------------------------------------|
| A Pydantic request/response model      | `schemas/feature_name.py`             |
| A database/ORM model                   | `models/feature_name.py`              |
| An API endpoint                        | `routes/feature_name.py`              |
| Business logic / rules                 | `services/feature_service.py`         |
| Shared dependencies (db, auth)         | `dependencies.py`                     |
| Environment config                     | `config.py`                           |
| App setup, middleware, router includes  | `main.py`                             |

### File Naming

| Type               | Convention    | Example                  |
|--------------------|---------------|--------------------------|
| All Python files   | snake_case    | `customer_service.py`    |
| Classes            | PascalCase    | `CustomerCreate`         |
| Functions          | snake_case    | `get_by_id`              |
| Constants          | UPPER_SNAKE   | `MAX_PAGE_SIZE`          |

### Layer Architecture

```
Route Handler     — receives HTTP request, returns response
  calls
Service           — business logic, no FastAPI imports
  calls
Database/Store    — data persistence (in-memory dict for now)
```

### Route Rules

- Use `APIRouter` per feature with prefix and tags
- Keep handlers thin — validate input, call service, return response
- Always annotate return type: `-> CustomerResponse`
- Use correct HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove)
- Use correct status codes: 200, 201, 204, 400, 404, 422

### Schema Rules

- Separate models for create, update, and response
- Use `Field()` for validation: `Field(..., min_length=1)`
- Use `Literal` for fixed choices: `Literal["lead", "contacted", "closed"]`
- Add examples via `model_config` for auto-generated docs

### Service Rules

- Pure Python — no FastAPI imports, no Request/Response objects
- Receives typed data (Pydantic models or primitives)
- Returns typed data
- Testable without HTTP

### Error Handling

- Use `HTTPException` in routes for expected errors (404, 400)
- Return consistent error shapes: `{"detail": "message"}`
- Never expose stack traces or internal details to clients

### Configuration

- Use `BaseSettings` from `pydantic_settings`
- Read from `.env` file locally, env vars in production
- Never hardcode secrets or URLs
- `.env` in `.gitignore`, provide `.env.example`

---

## Running the App

```bash
# Terminal 1 — Frontend
cd frontend
npm run dev                              # http://localhost:5173

# Terminal 2 — Backend
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 3001  # http://localhost:3001
```

API docs available at `http://localhost:3001/docs`

---

## Frontend-Backend Contract

The TypeScript `Customer` interface in `shared/types/index.ts` must match the Pydantic `CustomerResponse` in `schemas/customer.py`. When you change one, update the other.

```
Frontend (TypeScript)          Backend (Pydantic)
─────────────────────          ──────────────────
Customer                  ←→   CustomerResponse
  id: string                     id: str
  name: string                   name: str
  company?: string               company: str | None
  stage: Stage                   stage: Literal[...]
  notes: Note[]                  notes: list[NoteResponse]
  preferences: Record<...>      preferences: dict[str, str]
  lastContact: string            last_contact: datetime
  createdAt: string              created_at: datetime
```

Note: Python uses `snake_case`, TypeScript uses `camelCase`. Configure Pydantic to alias fields or transform in your API client.
