# Task Manager RESTful API Design & Integration

A complete internship project showing REST API CRUD endpoints, frontend API integration, API documentation, and Postman testing support.

## Tech Stack
- Backend: Node.js, Express.js
- Frontend: HTML, CSS, JavaScript
- Database: JSON file storage
- API Testing: Postman

## Features
- Create task
- Read all tasks
- Read single task by ID
- Update task
- Delete task
- Frontend connected with backend API
- API documentation included

## Project Structure
```
rest-api-task-manager/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── data/
│       └── tasks.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── API_DOCUMENTATION.md
└── README.md
```

## How to Run

### 1. Start Backend
```bash
cd backend
npm install
npm start
```

Backend runs on:
```bash
http://localhost:5000
```

### 2. Open Frontend
Open this file in browser:
```bash
frontend/index.html
```

## API Base URL
```bash
http://localhost:5000/api/tasks
```

## CRUD Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## GitHub Submission Checklist
- REST API endpoints CRUD
- API documentation
- Frontend API integration
- Postman testing screenshots
- Updated GitHub repository
