# API Documentation

## Base URL
```
http://localhost:5000/api/tasks
```

---

## 1. Get All Tasks

**Method:** GET  
**Endpoint:** `/api/tasks`

### Response
```json
[
  {
    "id": 1,
    "title": "Learn REST API",
    "description": "Understand CRUD operations",
    "completed": false,
    "createdAt": "2026-06-16T10:00:00.000Z"
  }
]
```

---

## 2. Get Task By ID

**Method:** GET  
**Endpoint:** `/api/tasks/:id`

### Example
```
GET /api/tasks/1
```

---

## 3. Create Task

**Method:** POST  
**Endpoint:** `/api/tasks`

### Body
```json
{
  "title": "Complete internship task",
  "description": "Build REST API and frontend"
}
```

### Response
```json
{
  "message": "Task created successfully",
  "task": {
    "id": 2,
    "title": "Complete internship task",
    "description": "Build REST API and frontend",
    "completed": false,
    "createdAt": "2026-06-16T10:00:00.000Z"
  }
}
```

---

## 4. Update Task

**Method:** PUT  
**Endpoint:** `/api/tasks/:id`

### Body
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true
}
```

---

## 5. Delete Task

**Method:** DELETE  
**Endpoint:** `/api/tasks/:id`

### Response
```json
{
  "message": "Task deleted successfully"
}
```

---

## Postman Testing Steps

1. Open Postman.
2. Create a new collection named `Task Manager REST API`.
3. Test all endpoints:
   - GET all tasks
   - GET task by ID
   - POST create task
   - PUT update task
   - DELETE task
4. Take screenshots and add them to your GitHub repo.
