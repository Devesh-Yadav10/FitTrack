# FitTrack Comprehensive Viva Voce Guide (BCA-311)
## Course: Bachelor of Computer Applications | Tecnia Institute of Advanced Studies, GGSIPU
### Student: Simran Arora (07517002024) | Project Guide: Mr. Indraprakash Srivastav

This guide prepares you for both conceptual and code-specific viva questions based on the actual implemented FitTrack repository.

---

### 1. General & Architecture Questions

#### Q1: What is the primary purpose and scope of the FitTrack system?
**Answer:** FitTrack is a personalized web-based activity and health tracking system designed to replace fragmented manual workout logging (e.g. notebooks and spreadsheets). It provides registered users with secure account authentication, exercise browsing, workout session logging, goal lifecycle management, interactive dashboard charts, and deterministic rule-based exercise suggestions. It is expressly non-clinical and does not offer medical diagnoses or prescriptive diets.

#### Q2: What is the MERN stack and why was it chosen for this project?
**Answer:** MERN stands for:
- **MongoDB:** A document-oriented NoSQL database that stores data in flexible, JSON-like BSON documents.
- **Express.js:** A minimalist web framework for Node.js used to architect RESTful API endpoints.
- **React.js:** A component-driven frontend library powering a reactive single-page application (SPA).
- **Node.js:** A high-performance V8 JavaScript runtime allowing full-stack JavaScript across client and server.
This stack provides high developer velocity, consistent data structures (JSON), and seamless state management.

#### Q3: Explain the 3-Tier Architecture of FitTrack.
**Answer:**
1. **Presentation Layer (Frontend):** React.js + Vite + Tailwind CSS handling UI components, routing, client-side validation, and Recharts rendering.
2. **Application Layer (Backend):** Node.js and Express.js hosting RESTful APIs, JWT authentication middleware, rate limiting, and business logic controllers.
3. **Data Layer (Database):** MongoDB storing collections for `User`, `Goal`, `Exercise`, `Workout`, and `Progress` via Mongoose ODM schemas.

---

### 2. Database & Data Modeling Questions

#### Q4: What are the five core collections implemented in FitTrack?
**Answer:** As specified in the STR Report Chapter 3 and Annexure A-7:
1. `User`: Account details, hashed passwords, and personal fitness profiles.
2. `Goal`: Fitness targets with status (Active, Completed, Paused).
3. `Exercise`: Seeded library of 28 exercises with categories (Cardio, Strength, Flexibility, Core) and difficulty levels.
4. `Workout`: Completed session logs linking user, exercise, duration, and date.
5. `Progress`: Time-stamped fitness milestones and aggregated metric totals.

#### Q5: How are relationships maintained between collections in MongoDB?
**Answer:** Through Mongoose `ObjectId` references (`ref: 'User'`, `ref: 'Exercise'`) and foreign key references. When queries require joined attributes, Mongoose `.populate('exercise_id', 'name category difficulty')` performs an internal lookup to populate the related exercise attributes without manual cross-referencing.

#### Q6: How does FitTrack protect user data isolation?
**Answer:** Every database read, update, or deletion for goals, workouts, and profiles explicitly binds the logged-in user's identity:
```javascript
const workouts = await Workout.find({ user_id: req.user._id });
```
This guarantees that users can never view, mutate, or delete records belonging to another account.

---

### 3. Backend & Security Questions

#### Q7: How is user authentication implemented in FitTrack?
**Answer:** FitTrack implements stateless JWT (JSON Web Token) authentication:
1. Upon registration or login, the user's password is verified using `bcrypt.compare`.
2. A signed token containing the user's `_id` is generated with `jwt.sign()` and sent in the JSON response.
3. Protected routes verify the token using custom middleware (`server/middleware/auth.js`) by extracting `Bearer <token>` from the HTTP `Authorization` header.

#### Q8: Why do we hash passwords using `bcryptjs` instead of simple encryption or storing plaintext?
**Answer:** Passwords must be hashed using a one-way cryptographic hash algorithm with salted rounds (work factor of 10 in FitTrack). Unlike two-way encryption, hashes cannot be decrypted. Storing salts ensures identical passwords yield different hash strings, protecting against rainbow table attacks.

#### Q9: What security middlewares are used on the Express server?
**Answer:**
- `helmet`: Sets secure HTTP headers (XSS filtering, frameguard, etc.).
- `cors`: Restricts Cross-Origin Resource Sharing to authorized client domains.
- `express-rate-limit`: Prevents brute-force authentication attacks on `/api/auth/login`.
- `express-validator`: Sanitizes and validates incoming request bodies on the server before database persistence.

---

### 4. Frontend & React Questions

#### Q10: How does FitTrack handle client-side state and authentication?
**Answer:** FitTrack uses the React Context API (`AuthContext.jsx` and `ToastContext.jsx`). The `AuthProvider` encapsulates user state, login/registration functions, and token persistence in `localStorage`, exposing `useAuth()` to all components without prop drilling.

#### Q11: How do dashboard statistics update when a workout is added or removed?
**Answer:** Dashboard metrics are never hardcoded. When `/api/workouts` receives a `POST` or `DELETE`, the backend updates both the Workout collection and aggregates the `Progress` collection. The client triggers a refetch of `/api/dashboard`, which returns newly aggregated totals and 7-day weekly breakdown directly from MongoDB.

#### Q12: How does the rule-based recommendation engine work?
**Answer:** The recommendation engine (`recommendationController.js`) inspects:
1. The user's preferred exercise categories and self-assessed fitness level.
2. Active goal descriptions (e.g. searching for keywords like "cardio", "run", "push").
3. Recent workout history to identify under-represented categories for balanced routine suggestions.
It pairs suggestions with explicit safety disclaimers, emphasizing non-clinical general wellness.

---

### 5. Five-Minute Viva Demonstration Script
1. **0:00 - 0:45 | Introduction & Academic Context:**
   - "Good morning respected examiners. My name is Simran Arora, enrollment number 07517002024. I am presenting FitTrack, developed as my BCA-311 Summer Training Project under the guidance of Mr. Indraprakash Srivastav."
2. **0:45 - 1:30 | Problem Statement & Architecture:**
   - "FitTrack addresses the challenge of maintaining scattered physical activity logs across paper notebooks and spreadsheets. It is built on the MERN stack with five core MongoDB collections."
3. **1:30 - 2:45 | Live Demonstration of Core Workflows:**
   - Show Landing Page -> Log in with demonstration account -> Open Dashboard.
   - Point out live-calculated statistics (Workouts, Duration, Active Goals) and Recharts weekly activity bar chart.
   - Open Exercise Library: demonstrate category filter (Cardio, Strength, Core) and search bar.
   - Log a new Workout session (e.g., 30 min Standard Push-Ups). Show toast notification and show how the record appears in Workout History.
   - Show how the Dashboard total duration automatically increments.
4. **2:45 - 3:45 | Goal Lifecycle & Recommendations:**
   - Navigate to Fitness Goals: show Active, Paused, and Completed states. Transition a goal from Active to Paused.
   - Navigate to Goal-Aligned Recommendations: explain the rule-based engine and the non-clinical safety notice.
5. **3:45 - 5:00 | Conclusion, Code Walkthrough & Q&A:**
   - Briefly show backend folder structure, Mongoose schemas, and automated test execution passing 11/11 tests. Thank the committee and invite questions.
