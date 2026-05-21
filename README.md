# Full Stack Development Programs - Complete Setup Guide

This folder contains 10 Full Stack Development laboratory programs built with Node.js, Express, React, Django, MongoDB, and Socket.IO.

---

## 📁 Project Structure

```
FSWD/
├── program1-express-basic/           # Basic Express Server
├── program2-express-mongodb/         # Express + MongoDB CRUD
├── program3-restful-api/             # RESTful API with Error Handling
├── program4-react-components/        # React Components Library
├── program5-react-calculator/        # React Calculator
├── program6-react-login/             # React Login Form
├── program7-chat/                    # Real-time Chat (Socket.IO)
│   ├── serverBackend/               # Backend (Node.js + Socket.IO)
│   └── client/                       # Frontend (React)
├── program8-django-datetime/         # Django: Date & Time Display
├── program9-django-lists/            # Django: Lists Display
├── program10-django-enrollment/      # Django: Student Enrollment
└── README.md                         # This file
```

---

## 🚀 Quick Start Guide

### Prerequisites

- **Node.js** (v14+) and npm
- **Python** (v3.8+) with pip
- **Django** (install via `pip install django`)
- **MongoDB** (for Programs 2 & 3 - optional but required if running those)

### Install Global Tools

```bash
# Install Django globally (if not already installed)
pip install django

# Verify installations
node --version
npm --version
python --version
django-admin --version
```

---

## 📋 Program Details & How to Run

### **Program 1: Basic Express Server**

**Description:** Simple Node.js/Express server with GET and POST routes returning JSON data.

**Folder:** `program1-express-basic/`

**Tech Stack:** Node.js, Express

**Installation:**

```bash
cd program1-express-basic
npm install
```

**Run:**

```bash
npm start
# OR
node server.js
```

**Access:**

- Home: http://localhost:3000
- API Get All: http://localhost:3000/api/data
- API Post: POST to http://localhost:3000/api/data

**Expected Output:**

```
Server running on port: 3000
```

---

### **Program 2: Express + MongoDB CRUD**

**Description:** Express server with MongoDB integration. Implements full CRUD operations (Create, Read, Update, Delete).

**Folder:** `program2-express-mongodb/`

**Tech Stack:** Node.js, Express, MongoDB, Mongoose

**Prerequisites:** MongoDB running locally at `mongodb://127.0.0.1:27017/studentDb`

**Installation:**

```bash
cd program2-express-mongodb
npm install
```

**Run:**

```bash
# Ensure MongoDB is running first
npm start
# OR
node server.js
```

**API Endpoints:**

- `GET /data` - Get all students
- `GET /data/:id` - Get student by ID
- `POST /data` - Create new student
- `PUT /data/:id` - Update student
- `DELETE /data/:id` - Delete student

**Request Example (POST):**

```json
{
  "id": 5,
  "name": "John Doe"
}
```

**Expected Output:**

```
Server running on port 3000
```

---

### **Program 3: RESTful API with Error Handling**

**Description:** Production-ready RESTful API with comprehensive error handling for CRUD operations.

**Folder:** `program3-restful-api/`

**Tech Stack:** Node.js, Express, MongoDB, Mongoose

**Prerequisites:** MongoDB running locally

**Installation:**

```bash
cd program3-restful-api
npm install
```

**Run:**

```bash
npm start
# OR
node server.js
```

**API Endpoints:**

- `GET /` - Root endpoint
- `GET /data` - Get all students
- `GET /data/:id` - Get student by ID
- `POST /data` - Create new student
- `PUT /data/:id` - Update student
- `DELETE /data/:id` - Delete student

**Expected Output:**

```
Server running on port 3000
```

---

### **Program 4: React Components Library**

**Description:** Reusable React components library including Button, Card, and Modal components.

**Folder:** `program4-react-components/`

**Tech Stack:** React, React DOM, React Scripts

**Components:**

- `Button` - Reusable button component
- `Card` - Reusable card component
- `Modal` - Reusable modal dialog component

**Installation:**

```bash
cd program4-react-components
npm install
```

**Run:**

```bash
npm start
```

**Access:** http://localhost:3000

**Features:**

- Click "Open Modal" button to toggle modal
- Displays reusable card component
- Demonstrates React hooks (useState)

**Expected Output:**

```
Compiled successfully!
You can now view program4-react-components in the browser.
  http://localhost:3000
```

---

### **Program 5: React Calculator**

**Description:** Interactive calculator application built with React.

**Folder:** `program5-react-calculator/`

**Tech Stack:** React, React DOM, React Scripts

**Installation:**

```bash
cd program5-react-calculator
npm install
```

**Run:**

```bash
npm start
```

**Access:** http://localhost:3000

**Features:**

- Basic arithmetic operations (+, -, \*, /)
- Clear button (C) - clears all
- CE button - deletes last digit
- Equals (=) button to calculate
- Dark slate theme with light display

**Operations:**

- `1 + 2 = 3`
- `10 * 5 = 50`
- `100 / 2 = 50`

---

### **Program 6: React Login Form**

**Description:** Simple login form with authentication validation.

**Folder:** `program6-react-login/`

**Tech Stack:** React, React DOM, React Scripts

**Installation:**

```bash
cd program6-react-login
npm install
```

**Run:**

```bash
npm start
```

**Access:** http://localhost:3000

**Login Credentials (Hardcoded):**

- Username: `admin`
- Password: `123`

**Features:**

- Username input field
- Password input field
- Login button with validation
- Alert on success/failure

---

### **Program 7: Real-Time Chat Application**

**Description:** Real-time chat application using Socket.IO for bidirectional communication between client and server.

**Folder:** `program7-chat/`

**Tech Stack:**

- Backend: Node.js, Express, Socket.IO, CORS
- Frontend: React, Socket.IO Client

#### **7A. Backend Setup**

**Installation:**

```bash
cd program7-chat/serverBackend
npm install
```

**Run:**

```bash
npm start
# OR
node server.js
```

**Access:** ws://localhost:5000 (WebSocket)

**Expected Output:**

```
Server running on port 5000
```

#### **7B. Frontend Setup**

**Installation:**

```bash
cd program7-chat/client
npm install
```

**Run (In a different terminal):**

```bash
npm start
```

**Access:** http://localhost:3000

**How to Use:**

1. Enter your username
2. Click "Join Chat"
3. Type a message and click "Send"
4. Messages broadcast to all connected users

**Features:**

- Real-time message broadcasting
- User joins/disconnects
- Scrollable message history
- Simple and clean UI

---

### **Program 8: Django - Display Current Date & Time**

**Description:** Django web application that displays the current server date and time.

**Folder:** `program8-django-datetime/`

**Tech Stack:** Django, Python

**Installation:**

```bash
cd program8-django-datetime
pip install django  # (if not already installed)
```

**Run Migrations (Already Done):**

```bash
python manage.py migrate
```

**Start Server:**

```bash
python manage.py runserver
```

**Access:** http://127.0.0.1:8000/

**Expected Output:**

```
Current Date and Time (Server): 2026-05-21 14:30:45.123456
```

**Project Structure:**

```
program8-django-datetime/
├── manage.py
├── datetime_project/        (Main project config)
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── timeapp/                 (Django app)
    ├── views.py
    ├── urls.py
    ├── apps.py
    └── __init__.py
```

---

### **Program 9: Django - Display Lists**

**Description:** Django app displaying an unordered list of fruits and an ordered list of students.

**Folder:** `program9-django-lists/`

**Tech Stack:** Django, Python

**Installation:**

```bash
cd program9-django-lists
pip install django  # (if not already installed)
```

**Run Migrations (Already Done):**

```bash
python manage.py migrate
```

**Start Server:**

```bash
python manage.py runserver
```

**Access:** http://127.0.0.1:8000/

**Expected Output:**

```
Fruits (Unordered List)
- Apple
- Banana
- Mango
- Orange

Selected Students (Ordered List)
1. Rahul
2. Anita
3. Kiran
4. Sneha
```

**Project Structure:**

```
program9-django-lists/
├── manage.py
├── list_project/            (Main project config)
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── list_project/
    └── listapp/             (Django app)
        ├── views.py
        ├── urls.py
        ├── templates/
        │   └── listapp/
        │       └── index.html
        └── __init__.py
```

---

### **Program 10: Django - Student Enrollment (Many-to-Many)**

**Description:** Django app managing student course enrollment with Many-to-Many relationships between Students and Courses.

**Folder:** `program10-django-enrollment/`

**Tech Stack:** Django, Python, SQLite

**Installation:**

```bash
cd program10-django-enrollment
pip install django  # (if not already installed)
```

**Run Migrations (Already Done):**

```bash
python manage.py makemigrations myapp
python manage.py migrate
```

**Create Admin User:**

```bash
python manage.py createsuperuser
# Follow prompts to set username and password
```

**Start Server:**

```bash
python manage.py runserver
```

**Access:**

- Main App: http://127.0.0.1:8000/
- Django Admin: http://127.0.0.1:8000/admin/

**How to Use:**

1. Visit `/admin/` and login with your superuser credentials
2. Add Courses (e.g., "Python", "JavaScript", "Django")
3. Add Students (e.g., "Alice", "Bob", "Charlie")
4. Assign Students to Courses via Many-to-Many field
5. Go back to `/` and select a course from the dropdown
6. View all students enrolled in that course

**Models:**

```python
class Course(models.Model):
    name = CharField(max_length=50)

class Student(models.Model):
    name = CharField(max_length=50)
    courses = ManyToManyField(Course)
```

**Project Structure:**

```
program10-django-enrollment/
├── manage.py
├── myproject/               (Main project config)
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── myapp/                   (Django app)
    ├── models.py
    ├── views.py
    ├── urls.py
    ├── admin.py
    ├── templates/
    │   └── home.html
    └── __init__.py
```

---

## 🔧 Troubleshooting

### Node.js Programs

**Issue:** `Port 3000 already in use`

```bash
# Change port (Windows PowerShell)
$env:PORT=3001; npm start

# Or kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Issue:** `npm: command not found`

```bash
# Install Node.js from https://nodejs.org/
# Then verify
node --version
npm --version
```

### React Programs

**Issue:** `react-scripts: command not found`

```bash
npm install react-scripts
```

**Issue:** Blank page at localhost:3000

```bash
# Clear cache and rebuild
rm -r node_modules package-lock.json
npm install
npm start
```

### Django Programs

**Issue:** `ModuleNotFoundError: No module named 'django'`

```bash
pip install django
```

**Issue:** Port 8000 already in use

```bash
python manage.py runserver 8001
# Access at http://127.0.0.1:8001/
```

**Issue:** Database locked

```bash
rm db.sqlite3
python manage.py migrate
```

### MongoDB Programs (2 & 3)

**Issue:** MongoDB connection refused

```bash
# Make sure MongoDB is running
# Windows: Start MongoDB service
# OR run manually:
mongod --dbpath <path-to-data-folder>
```

**Issue:** Database not found

```bash
# MongoDB creates db automatically on first write
# Just run the program and POST data
```

---

## 📝 Running Multiple Programs Simultaneously

### Terminal 1 - Program 1 (Express)

```bash
cd program1-express-basic
npm start
```

### Terminal 2 - Program 7 Backend (Socket.IO)

```bash
cd program7-chat/serverBackend
npm start
```

### Terminal 3 - Program 7 Frontend (React)

```bash
cd program7-chat/client
npm start
```

### Terminal 4 - Program 8 (Django)

```bash
cd program8-django-datetime
python manage.py runserver
```

---

## 🌐 Browser URLs Summary

| Program  | URL                   | Port |
| -------- | --------------------- | ---- |
| 1        | http://localhost:3000 | 3000 |
| 2        | (API Only)            | 3000 |
| 3        | http://localhost:3000 | 3000 |
| 4        | http://localhost:3000 | 3000 |
| 5        | http://localhost:3000 | 3000 |
| 6        | http://localhost:3000 | 3000 |
| 7 Client | http://localhost:3000 | 3000 |
| 7 Server | ws://localhost:5000   | 5000 |
| 8        | http://127.0.0.1:8000 | 8000 |
| 9        | http://127.0.0.1:8000 | 8000 |
| 10       | http://127.0.0.1:8000 | 8000 |

---

## 📦 Installed Dependencies

### Node.js Programs

```json
{
  "program1": ["express"],
  "program2": ["express", "mongoose"],
  "program3": ["express", "mongoose"],
  "program4": ["react", "react-dom", "react-scripts"],
  "program5": ["react", "react-dom", "react-scripts"],
  "program6": ["react", "react-dom", "react-scripts"],
  "program7-backend": ["express", "socket.io", "cors"],
  "program7-client": ["react", "react-dom", "react-scripts", "socket.io-client"]
}
```

### Python/Django

- django (6.0.5)
- asgiref (3.11.1)
- sqlparse (0.5.5)

---

## 🎯 Learning Outcomes

- **Programs 1-3:** Backend API development with Node.js & Express
- **Programs 4-6:** Frontend UI development with React
- **Program 7:** Real-time communication with WebSockets & Socket.IO
- **Programs 8-10:** Backend development with Django & Python

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Django Documentation](https://docs.djangoproject.com/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

## 📧 Notes

- Each program is independent and can run separately
- Programs 2 & 3 require MongoDB to be running locally
- React programs (4-7 client) default to port 3000; use `PORT=3001 npm start` for different ports
- Django programs (8-10) default to port 8000
- All files follow the exact structure from the Fullstack.docx specification

---

**Created:** May 21, 2026  
**Version:** 1.0

Happy coding! 🚀
