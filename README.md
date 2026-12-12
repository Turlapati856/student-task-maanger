
# Student Task Manager

## Project Description
Student Task Manager is a MERN stack web application that helps students organize, manage and track their daily tasks.

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- JavaScript
- HTML
- CSS
- Axios

## Features
- Add new tasks
- View all tasks
- Update task status
- Mark tasks as completed
- Undo completed tasks
- Delete tasks
- Filter tasks by All, Pending and Completed
- Dashboard with task statistics
- Input validation

## Project Structure

student-task-maanger/
- backend/
  - config/
  - models/
  - routes/
  - server.js
  - package.json
  - .env
- frontend/
  - src/
    - App.jsx
    - App.css
    - main.jsx
  - index.html
  - package.json
- README.md

## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Backend Setup

cd backend

npm install

Create a .env file with:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_task_manager

Start backend:

npm run dev

### 3. Frontend Setup

Open another terminal:

cd frontend

npm install

npm run dev

### 4. Open Application

http://localhost:5173/

## Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Add a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Database
MongoDB is used to store student tasks.

## Author
Student Task Manager Project


## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add New Task
![Add Task](screenshots/add-task.png)

### Task Management
![Task Management](screenshots/task-management.png)