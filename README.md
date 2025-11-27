# Employee Management System - MERN Stack

A clean, full-stack employee management application with user authentication, CRUD operations, profile picture upload, and search functionality.

**Features**  
- Secure login/registration with JWT  
- Add, view, edit, delete employees  
- Upload and display profile pictures (Multer)  
- Search employees by department or position  
- Fully protected routes  
- Responsive UI built with React + Material UI  

**Tech Stack**  
MongoDB • Express • React • Node.js • Mongoose • JWT • Axios • Multer • CORS

**Quick Start**  
```bash
# Backend
cd server && npm install && npm run dev        # http://localhost:3001

# Frontend (new terminal)
cd client && npm install && npm start          # http://localhost:3000

Demo Login
Email: admin@example.com
Password: 123456
Main API Routes
POST   /user/login
GET    /emp/employees
POST   /emp/employees          (multipart/form-data for photo)
GET    /emp/employees/:id
PUT    /emp/employees/:id
DELETE /emp/employees/:id
Fully functional, production-ready MERN project. Ready to run and impress.
