# CodeMentor AI

A local, free-first EdTech workspace. Phase 1 established the React dashboard, routing, theme and language settings, and FastAPI health check. Phase 2 added the searchable DSA Shelf. Phase 3 added structured local lessons, Java implementations, practice problems, and saved learning progress. Phase 4 added a step-by-step algorithm visualizer powered by local structured traces. Phase 5 added a Java coding-practice workspace with local questions and drafts. Phase 7 adds the trilingual, progress-tracked Interview Shelf. Phase 8 adds the Interactive Learning Desk with local roadmaps, resources, project ideas, and independent progress tracking.

## What you need

- Node.js 20 or newer
- Python 3.11 or newer
- Two terminal windows (one for frontend, one for backend)

No API keys or paid services are required for lessons, visualization, or coding practice. Code execution is disabled by default; enabling it requires a separately hosted, isolated Judge0 CE instance.

## Project structure

```
codementor-ai/
  frontend/     React + Vite app
  backend/      FastAPI app
  README.md
```

## 1. Backend setup

Open a terminal in the project root, then run:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

If PowerShell blocks the venv script, run this once, then activate again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Check the API in a browser: [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health)

API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

## 2. Frontend setup

Open a **second** terminal in the project root, then run:

```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```

Open the app: [http://localhost:5173](http://localhost:5173)

The dashboard calls the backend `/health` endpoint. Keep both servers running.

## Useful commands

Frontend production build:

```powershell
cd frontend
npm run build
```

Run the visualizer trace tests:

```powershell
cd frontend
npm run test:visualizer
```

Run coding-practice tests:

```powershell
cd frontend
npm run test:coding
```

Run Interview Shelf tests:

```powershell
cd frontend
npm run test:interview
```

Run Interactive Learning Desk tests:

```powershell
cd frontend
npm run test:learning
```

Run backend tests:

```powershell
cd backend
.\.venv\Scripts\python.exe -m unittest discover -s tests
```

Preview that build:

```powershell
cd frontend
npm run preview
```

## Environment files

Copy each `.env.example` to `.env`. Do not put secrets in git.

- `frontend/.env` — `VITE_API_URL` (default `http://127.0.0.1:8000`)
- `backend/.env` — app name, environment, CORS origins, and optional execution provider configuration

Supabase is planned later. Those values stay commented out for now.

## Pages

| Route | Page |
| --- | --- |
| `/` | Dashboard |
| `/dsa-shelf` | DSA Shelf: categories, search, filters, and learning progress |
| `/dsa-shelf/:topicId` | DSA topic details and practice prompts |
| `/algorithm-visualizer` | Step-by-step traces for Linear Search, Binary Search, Two Sum, Sliding Window Maximum Sum, Prefix Sum, and Reverse an Array |
| `/coding-practice` | Java practice workspace and question list |
| `/coding-practice/:questionId` | Problem details, Monaco editor, custom input, and execution results |
| `/interview-shelf` | Searchable, filterable interview question shelf across 13 subjects |
| `/interview-shelf/:questionId` | Detailed interview answer, practical example, follow-ups, and saved progress |
| `/learning-desk` | Searchable dashboard of nine guided learning paths |
| `/learning-desk/:pathId` | Path roadmap, ordered steps, milestones, resources, projects, and progress |
| `/settings` | Theme and language |

Language options: English, Hindi, Hinglish. Light and dark theme and DSA unit progress are saved in the browser. DSA lessons are local JavaScript data and include arrays, strings, two pointers, sliding window, prefix sum, hashing, binary and linear search, recursion, complexity analysis, and basic mathematics. No paid APIs or API keys are required.

The Interview Shelf contains local, trilingual question content across Java, C++, Python, JavaScript, SQL, DBMS, Operating Systems, Computer Networks, OOP, DSA, Machine Learning, Deep Learning, and Artificial Intelligence. Search questions by category, topic, prompt, or answer and filter by difficulty. Question progress is stored separately in browser storage with `not attempted` as the default; opening a question does not mark it attempted. No mock interview or AI evaluation is implemented.

The Interactive Learning Desk contains nine local paths: Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, Web Development, Data Science, Cloud Computing, Cybersecurity, and App Development. Each path includes prerequisites, three ordered levels, step explanations and exercises, milestones, estimated hours, external learning resources, and three levelled project ideas. English, Hindi, and Hinglish are supported. Marking a step complete is explicit; opening a path does not change progress. Learning Desk progress uses its own `codementor-learning-desk-progress` browser storage key and does not overwrite DSA or Interview progress. External resources are labeled and open in a new tab. Cloud and cybersecurity exercises are designed to avoid requiring paid cloud resources or unauthorized system testing.

The visualizer displays local pseudocode, Java examples, variables, pointers, and immutable step snapshots. Java is never executed in the browser. To test it manually, open `/algorithm-visualizer`, select each algorithm, step forward and backward, reset, change playback speed, and apply custom inputs. Try empty arrays, an unsorted array for a sorted-input algorithm, and invalid window sizes to verify validation. Switch language and theme using the existing header controls.

The coding workspace contains ten local questions. Drafts, attempted questions, and confirmed successful submissions are stored separately from DSA lesson progress in browser storage. The editor remains usable when execution is disabled, but Run and Submit report an explicit configuration error rather than showing fabricated output. Public examples are visible; hidden test inputs, expected results, and output are not returned to the frontend.

### Optional isolated Java execution

The FastAPI application does not execute student code. The existing provider submits to a self-hosted [Judge0 CE](https://github.com/judge0/judge0) instance and polls its results. Submissions use CPU, wall-time, memory, and network limits. The default provider is disabled.

#### Current deployment status

Judge0 CE's official v1.13.1 deployment instructions provide a Docker Compose release bundle, but state that the service is only tested on Linux. The official Compose file sets `privileged: true` for both the Judge0 server and worker containers. This project has an explicit requirement not to relax container security restrictions, so this repository does **not** copy or launch that Compose file. The current Windows environment also has no Docker CLI, Docker Desktop executable, or Docker service. Actual Java execution is therefore **not enabled or end-to-end verified** here.

For a future deployment, use a dedicated Linux VM or host and review the privilege requirement against the security policy before starting Judge0. The official v1.13.1 procedure recommends Ubuntu 22.04 and a GRUB kernel setting, `systemd.unified_cgroup_hierarchy=0`, followed by a reboot. Do not apply that host-level change to Windows or a shared machine. The official procedure uses this sequence **inside that Linux host**:

```bash
# Download and extract the official release archive, then enter its directory.
# Set unique REDIS_PASSWORD and POSTGRES_PASSWORD values in judge0.conf first.
docker compose up -d db redis
# Wait for the database and Redis to initialize.
docker compose up -d

# Stop the stack:
docker compose down
```

These are upstream commands only, **not approved to run under the current no-privileged-containers constraint**. The official Compose file grants privileged mode to the Judge0 server and workers; this repository therefore does not add a local Compose file or claim that execution is enabled. Follow the [official Judge0 CE deployment procedure](https://github.com/judge0/judge0/blob/v1.13.1/CHANGELOG.md#deployment-procedure) and use its release archive rather than an unpinned Compose file.

After an approved, reachable Judge0 instance is available, append these settings to `backend/.env` (do not put them in the frontend env file) and restart FastAPI:

```dotenv
CODING_EXECUTION_PROVIDER=judge0
JUDGE0_BASE_URL=http://<LINUX_VM_IP>:2358
JUDGE0_JAVA_LANGUAGE_ID=62
JUDGE0_REQUEST_TIMEOUT_SECONDS=8
# Optional, only if your Judge0 instance requires it:
# JUDGE0_AUTH_TOKEN=<private-token>
```

From Windows PowerShell, check connectivity to an approved VM with `Test-NetConnection <LINUX_VM_IP> -Port 2358`, then verify the Java language is exposed by Judge0:

```powershell
$judge0Host = '<LINUX_VM_IP>'
Invoke-RestMethod -Uri "http://${judge0Host}:2358/languages" |
  Where-Object { $_.id -eq 62 }
```

Keep all generated Judge0 passwords and any auth token private; never add them to React environment variables or commit them. Set `CODING_EXECUTION_PROVIDER=disabled` (or remove the Judge0 URL) to turn execution back off. Submission tracking is currently in memory, so active submissions are lost if the backend restarts.

For manual coding-workspace checks, open `/coding-practice`, choose a question, edit and reset the Java starter, refresh to verify the draft persists, and try Run/Submit while execution is disabled. The UI should show the configuration error and no output or successful submission. Theme and language controls should continue to work on both the list and question routes.
