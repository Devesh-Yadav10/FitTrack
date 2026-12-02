# FitTrack Requirement Traceability Matrix (RTM)
## Tecnia Institute of Advanced Studies | BCA-311 (2026–27)

| Requirement ID | Report Specification | Implemented Module | Backend Endpoints & Files | MongoDB Entity | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-01** | User Registration & Password Hashing | Authentication | `POST /api/auth/register`<br>`controllers/authController.js` | `User` | **Verified Passed** (Bcrypt 10 rounds, min 6 char, lowercase email) |
| **REQ-02** | User Login & JWT Session Management | Authentication | `POST /api/auth/login`<br>`middleware/auth.js` | `User` | **Verified Passed** (Signed JWT token, protected route verification) |
| **REQ-03** | User Profile & Preferences | User Module | `GET /api/users/profile`<br>`PUT /api/users/profile` | `User` (`profile` object) | **Verified Passed** (Fitness level, preferred categories, optional age/height/weight) |
| **REQ-04** | Goal Management (Active, Paused, Completed) | Goals Module | `GET /api/goals`<br>`POST /api/goals`<br>`PATCH /api/goals/:id/status`<br>`DELETE /api/goals/:id` | `Goal` | **Verified Passed** (State transitions, user data isolation, cascading list update) |
| **REQ-05** | Exercise Catalog with Category/Difficulty Filter | Exercises Module | `GET /api/exercises`<br>`GET /api/exercises/:id`<br>`models/Exercise.js` | `Exercise` | **Verified Passed** (28 seeded exercises, text search, difficulty & category query filters) |
| **REQ-06** | Workout Logging & Duration Validation | Workouts Module | `POST /api/workouts`<br>`validators/index.js` | `Workout` | **Verified Passed** (Strict duration > 0 validation, date <= now, exercise ref validation) |
| **REQ-07** | Chronological Workout History & Filtering | History Module | `GET /api/workouts`<br>`DELETE /api/workouts/:id` | `Workout` | **Verified Passed** (Sorted by date desc, populated exercise attributes, delete modal) |
| **REQ-08** | Dashboard Summary Cards & Aggregation | Analytics Module | `GET /api/dashboard`<br>`controllers/analyticsController.js` | `Workout`, `Goal` | **Verified Passed** (Live DB calculation of total sessions, minutes, active & completed goals) |
| **REQ-09** | Interactive Visual Charts | Frontend UI | `DashboardPage.jsx`<br>`Recharts` (Bar, Donut, Line) | `Workout`, `Goal` | **Verified Passed** (Weekly 7-day activity bar, exercise category distribution donut) |
| **REQ-10** | Progress Milestone Tracking | Progress Module | `GET /api/progress`<br>`models/Progress.js` | `Progress` | **Verified Passed** (Syncs Sessions Count and Total Minutes upon workout creation/deletion) |
| **REQ-11** | Rule-Based Suggestion Engine | Recommendations | `GET /api/recommendations`<br>`controllers/recommendationController.js` | `Exercise`, `Goal`, `User` | **Verified Passed** (Deterministic goal alignment & routine balance with non-clinical safety disclosures) |
| **REQ-12** | Responsive Mobile Layout | Design System | `DashboardLayout.jsx`<br>`Sidebar.jsx`, Tailwind CSS | N/A | **Verified Passed** (Collapsible mobile navigation drawer, fluid grid, dark navy theme) |
