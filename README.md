# 📝 Todo Full Stack Application

A modern full-stack Todo Management application built with **React**, **Vite**, **Tailwind CSS**, **Node.js**, and **Express**.

The application provides a clean and responsive interface for managing daily tasks while exposing a RESTful API for CRUD operations. Todos are persisted using a local JSON datastore, making the project lightweight and easy to run locally.

---

## 🚀 Features

### Frontend

* Modern React application
* Responsive UI with Tailwind CSS
* Add new todos
* Edit todos inline
* Mark todos as completed
* Delete individual todos
* Filter todos:
  * All
  * Active
  * Completed
* Clear all completed tasks
* Loading and error handling states

### Backend

* RESTful API built with Express
* UUID-based todo identifiers
* Persistent storage using JSON files
* CORS enabled
* Input validation
* Timestamp tracking

---

### Main Features

* Create tasks
* Update tasks
* Toggle completion status
* Delete tasks
* Filter task views
* Clear completed tasks

---

# 📸 Application Screenshots

<div align="center">

<img src="./Images/Todo.png" width="800"/>

### Main Dashboard

<img src="./Images/Todo2.png" width="800"/>

### Creating Todos

<img src="./Images/Todo3.png" width="800"/>

### Managing Tasks

<img src="./Images/Todo4.png" width="800"/>

### Filtering Tasks

<img src="./Images/Todo5.png" width="800"/>

### Completed Tasks View

</div>

---

# 🏗️ Architecture

```text
┌─────────────────┐
│   React App     │
│  (Frontend)     │
└────────┬────────┘
         │ HTTP Requests
         ▼
┌─────────────────┐
│ Express Server  │
│   REST API      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ todos.json      │
│ Local Database  │
└─────────────────┘
```

---

# 📂 Project Structure

```bash
Todo-FullStack/
│
├── Backend/
│   ├── data/
│   │   └── todos.json
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── Images/
```

---

# 🛠️ Tech Stack

## Frontend

* React 
* Vite
* Tailwind CSS
* JavaScript (ES6+)

## Backend

* Node.js
* Express
* CORS

## Storage

* JSON File Storage

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/mkarthikpai/Todo-FullStack.git

cd Todo-FullStack
```

---

# 🔧 Backend Setup

Navigate to the backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Run server:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

Backend will start on:

```bash
http://localhost:5000
```

---

# 🎨 Frontend Setup

Navigate to the frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔌 API Documentation

Base URL:

```http
http://localhost:5000/api
```

---

## Get All Todos

### Request

```http
GET /todos
```

### Response

```json
[
  {
    "id": "1d5c4e90",
    "title": "Learn React",
    "completed": false,
    "createdAt": "2025-01-01T10:00:00Z"
  }
]
```

---

## Create Todo

### Request

```http
POST /todos
```

### Body

```json
{
  "title": "Build a full stack app"
}
```

### Response

```json
{
  "id": "uuid",
  "title": "Build a full stack app",
  "completed": false,
  "createdAt": "2025-01-01T10:00:00Z"
}
```

---

## Update Todo

### Request

```http
PUT /todos/:id
```

### Body

```json
{
  "title": "Updated title",
  "completed": true
}
```

### Response

```json
{
  "id": "uuid",
  "title": "Updated title",
  "completed": true,
  "updatedAt": "2025-01-01T10:30:00Z"
}
```

---

## Delete Todo

### Request

```http
DELETE /todos/:id
```

### Response

```json
{
  "message": "Todo deleted"
}
```

---

# 📋 Todo Object Schema

```json
{
  "id": "uuid",
  "title": "Task title",
  "completed": false,
  "createdAt": "ISO Date",
  "updatedAt": "ISO Date"
}
```

---

# ✨ User Experience

### Add Task

Users can quickly create new tasks using the input field.

### Edit Task

Double-click any task to edit it inline.

### Complete Task

Toggle task completion with a single click.

### Filter Tasks

View:

* All Tasks
* Active Tasks
* Completed Tasks

### Clear Completed

Remove all completed tasks at once.

---

# 🔒 Validation

The backend validates:

* Empty titles are rejected
* Invalid IDs return 404
* Requests are parsed using Express JSON middleware

Example error:

```json
{
  "error": "Title is required"
}
```

---

# 🚀 Future Improvements

* MongoDB integration
* User authentication
* JWT authorization
* Due dates
* Categories & tags
* Drag-and-drop sorting
* Dark mode
* Docker support
* Deployment to Render/Vercel

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**M Karthik Pai**

GitHub: https://github.com/mkarthikpai

---

# ⭐ Show Your Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
