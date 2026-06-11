StudyNotebook - SENG 216 Web Programming Term Project
Saran Can Sönmez

=== What it is ===
A personal study management web application for students.
Users can register/login and manage Courses, Assignments,
Schedule, Resources, and Announcements (full CRUD).

=== Tech Stack ===
- Backend: .NET Core Web API (C#)
- Database: MySQL (local)
- Frontend: React + Vite
- Styling: Bootstrap 5

=== Setup Instructions ===

1. DATABASE
   - Open MySQL Workbench
   - Run the included file: studynotebook_dump.sql
     (Server > Data Import > Import from Self-Contained File)
   - This creates the 'studynotebook' database with all tables and sample data
   - Update the connection string in backend/appsettings.json
     with your MySQL username and password

2. BACKEND
   - Open a terminal in the 'backend' folder
   - Run: dotnet restore
   - Run: dotnet run
   - API runs at http://localhost:5031
   - Swagger UI at http://localhost:5031/swagger

3. FRONTEND
   - Open a terminal in the 'frontend' folder
   - Run: npm install
   - Run: npm run dev
   - Open http://localhost:5173 in browser

=== Test Account ===
Username: Saran Can
Password: (password123)

Or register a new account from the login page.

=== Notes ===
- Both backend and frontend must be running at the same time.
- The database must be running locally via MySQL.