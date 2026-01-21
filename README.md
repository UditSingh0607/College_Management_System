# Mini College Management System

A professional, role-based internal system for managing college operations.

## Tech Stack
- **Backend:** Node.js, Express.js, PostgreSQL, Prisma ORM
- **Frontend:** React (Vite), Vanilla CSS, Lucide Icons
- **Infrastructure:** Docker, Docker Compose

## Features
- **Admin:** Full CRUD for Students, Teachers, Courses, and Subjects. Assignment management.
- **Teacher:** Subject-scoped access to students, attendance marking, and marks entry.
- **Student:** View own attendance and marks with eligibility status (75% rule).
- **Security:** JWT Authentication, Role-Based Access Control (RBAC).

## Getting Started

### Prerequisites
- Docker & Docker Compose installed.

### Run with Docker
1. Clone the repository.
2. Run the following command in the root directory:
   ```bash
   docker-compose up --build
   ```
3. The system will be available at:
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`

### Database Setup
Prisma migrations and seed will run automatically within the Docker container.

## Sample Credentials

| Role | Username | Password |
|------|----------|----------|
| **Admin** | admin | admin123 |

*Note: Teachers and Students must be created by the Admin after login.*

## Business Rules
- **Attendance Rule:** If a student's attendance is less than **75%** for a subject, they are marked as **"Not Eligible for Exam"**.
- **Access Control:** Teachers only see students in their assigned subjects. Students only see their own data.
