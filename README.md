# FitTrack – A Personalized Fitness and Health Tracking System

> **BCA Final Year Summer Training Project (Paper Code: BCA-311)**  
> **Student:** Simran Arora (Enrollment: `07517002024`)  
> **Institution:** Tecnia Institute of Advanced Studies, Affiliated with Guru Gobind Singh Indraprastha University (GGSIPU), Delhi  
> **Faculty Supervisor:** Mr. Indraprakash Srivastav (Assistant Professor)  
> **Internship Domain:** Full Stack Developer at MNB Soft Solutions (Certificate ID: MNB0032)

---

## 1. Project Overview & Motivation
**FitTrack** is a full-stack, database-driven fitness and activity management web application developed from scratch using the **MERN** technology stack (MongoDB, Express.js, React.js Vite, and Node.js). 

FitTrack addresses the challenge of maintaining fragmented personal physical activity logs across paper notebooks and spreadsheet files. The system provides a centralized, secure interface for activity tracking, personal goal follow-through, exercise library lookup, and chronological history analytics.

**Non-Clinical Wellness Scope:** FitTrack is engineered strictly as an activity organization utility. It is expressly not a medical device or diagnostic system and avoids restrictive dietary prescriptions, competitive body comparisons, or pressure to exercise excessively.

---

## 2. Technology Stack
- **Frontend Presentation Layer:**
  - **Framework:** React.js 19 with Vite bundler
  - **Styling:** Tailwind CSS (Theme: #0B1120 deep navy, #10B981 emerald green accents, #38BDF8 cyan highlights)
  - **Routing:** React Router DOM (Declarative public & protected routing)
  - **State Management:** React Context API (`AuthContext`, `ToastContext`)
  - **Visualizations:** Recharts (Responsive bar, line, and donut charts)
  - **Icons:** Lucide React
  - **HTTP Client:** Axios with JWT Bearer request interceptors
- **Backend Application Layer:**
  - **Runtime & Framework:** Node.js with Express.js RESTful APIs
  - **Security:** Helmet HTTP headers, CORS protection, express-rate-limit brute force defense
  - **Authentication:** Stateless JSON Web Tokens (JWT) & bcryptjs (10 salted rounds)
  - **Input Validation:** Express-validator with centralized error handling
- **Database Layer:**
  - **Database:** MongoDB Community Server / MongoDB Atlas / Embedded MongoMemoryServer
  - **ODM:** Mongoose ODM with relational ObjectId schemas and population

---

## 3. Database Schema (5 Core MongoDB Collections)
The database structure strictly implements Chapter 3 and Annexure A-7 of the project report:
1. **`User` Collection:** Stores user identity, unique email, hashed password, and fitness preferences (fitness level, preferred categories, optional age/height/weight).
2. **`Goal` Collection:** Maintains user-specific activity goals with states: `Active`, `Completed`, and `Paused`.
3. **`Exercise` Collection:** A catalog of 28 curated exercises with category (`Cardio`, `Strength`, `Flexibility`, `Core`), difficulty (`Beginner`, `Intermediate`, `Advanced`), target muscle groups, and safety guidelines.
4. **`Workout` Collection:** Logs completed sessions linking user and exercise, duration in minutes, workout date, sets, reps, and reflection notes.
5. **`Progress` Collection:** Aggregated metrics (`Total Minutes`, `Sessions Count`) automatically recalculated upon workout creation and deletion.

---

## 4. Installation and Startup Instructions (Windows Compatible)

### Prerequisites
- **Node.js** (v18.0.0 or higher recommended, verified on v24.22.1)
- **npm** (v9.0.0 or higher, verified on v11.19.1)
- Optional: MongoDB Community Server (If not running locally, the application automatically launches an isolated in-memory MongoDB instance for development & testing).

### Step 1: Clone or Navigate to the Workspace
```powershell
cd C:\Users\deves\devesh\FitTrack
```

### Step 2: Install Dependencies
Run the root setup command to install dependencies across root, server, and client:
```powershell
npm run setup
```

### Step 3: Configure Environment Variables
Verify the `.env` files in `server/` and `client/` (pre-configured defaults are provided):
- **`server/.env`**:
  ```env
  PORT=5000
  MONGODB_URI=mongodb://127.0.0.1:27017/fittrack
  JWT_SECRET=fittrack_super_secure_jwt_secret_key_2026_tiastrain
  NODE_ENV=development
  CLIENT_URL=http://localhost:5173
  USE_MEMORY_DB=true
  ```
- **`client/.env`**:
  ```env
  VITE_API_URL=http://localhost:5000/api
  ```

### Step 4: Seed the Database
Seed the 28 exercises and the demonstration user account with sample goals and workouts:
```powershell
npm run seed
```

### Step 5: Launch the Application
Run both backend Express server and Vite frontend client concurrently:
```powershell
npm run dev
```

- **Frontend Application URL:** [http://localhost:5173](http://localhost:5173)
- **Backend API Server URL:** [http://localhost:5000](http://localhost:5000)
- **Health Check Endpoint:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 5. Demonstration Account Credentials
For academic examination, testing, and evaluation, use the pre-seeded demonstration account:
- **Email:** `demo.fittrack@example.com`
- **Password:** `DemoPass123!`
*(A "Fill Demonstration Account" button is also provided directly on the Login page for convenience).*

---

## 6. Running Automated Tests
FitTrack includes an automated unit, integration, and system test suite validating database connection, model validation, duplicate rejection, negative duration blocks, goal transitions, and progress synchronization:
```powershell
npm test
```
**Test Results:** 11 passed, 0 failed.

---

## 7. Project Documentation Index
- **Academic Diagrams (Mermaid):** [`documentation/diagrams/system_diagrams.md`](file:///c:/Users/deves/devesh/FitTrack/documentation/diagrams/system_diagrams.md) (Architecture, ERD, DFD Level 0, DFD Level 1, Validation Flowchart)
- **Requirement Traceability Matrix:** [`documentation/requirements/traceability_matrix.md`](file:///c:/Users/deves/devesh/FitTrack/documentation/requirements/traceability_matrix.md)
- **Viva Voce Exam Preparation Guide:** [`documentation/academic/VIVA_GUIDE.md`](file:///c:/Users/deves/devesh/FitTrack/documentation/academic/VIVA_GUIDE.md) (40+ questions, 5-minute presentation script)
- **Application Screenshots:** [`documentation/screenshots/`](file:///c:/Users/deves/devesh/FitTrack/documentation/screenshots/)
