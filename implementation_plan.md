# FitTrack Implementation Plan & Task Checklist

## 1. Project Overview
- **Project Title:** FitTrack – A Personalized Fitness and Health Tracking System
- **Academic Context:** BCA Final-Year Summer Training Project (STR BCA-311), Tecnia Institute of Advanced Studies, GGSIPU, Delhi
- **Student:** Simran Arora (Enrollment: 07517002024), Supervisor: Mr. Indraprakash Srivastav, Training Org: MNB Soft Solutions (Certificate ID: MNB0032)
- **Architecture:** Modular MERN (MongoDB / Express.js / React.js Vite / Node.js) with Tailwind CSS, Lucide icons, Recharts, JWT authentication, bcryptjs, and comprehensive data isolation.

## 2. Five Core MongoDB Collections (Report-Aligned)
1. **User:** `_id`, `name`, `email`, `password_hash`, `profile` ({ age, height, weight, fitness_level, preferred_categories, interests }), timestamps
2. **Goal:** `_id`, `user_id` (ref: User), `target`, `start_date`, `status` (Active, Completed, Paused), `target_type`, `target_value`, timestamps
3. **Exercise:** `_id`, `name`, `category` (Cardio, Strength, Flexibility, Core), `difficulty` (Beginner, Intermediate, Advanced), `description`, `muscle_group`, `safety_information` (>= 24 curated records)
4. **Workout:** `_id`, `user_id` (ref: User), `exercise_id` (ref: Exercise), `duration`, `date`, `notes`, `sets`, `repetitions`, timestamps
5. **Progress:** `_id`, `user_id` (ref: User), `metric`, `value`, `recorded_date`, timestamps

## 3. Implementation Checklist
- [x] Phase 1: Reference document analysis & requirement extraction
- [x] Phase 2: Workspace initialization & directory structuring
- [x] Phase 3: Server dependencies, database fallback layer (Atlas/Local MongoDB support with MongoMemoryServer)
- [ ] Phase 4: Mongoose models, validation, JWT auth middleware, centralized error handling
- [ ] Phase 5: REST APIs (Auth, Profile, Goals, Exercises, Workouts, Progress, Dashboard, Recommendations)
- [ ] Phase 6: Client styling, theme configuration (#0B1120 navy, #10B981 emerald, #38BDF8 cyan), Tailwind CSS setup
- [ ] Phase 7: React Context (AuthContext, ToastContext), Axios instance with token interceptors
- [ ] Phase 8: Core public pages (Landing Page with hero & features, Login, Register, About)
- [ ] Phase 9: Protected layout & navigation (Sidebar, Topbar, Responsive Mobile Drawer)
- [ ] Phase 10: Protected feature pages:
  - Dashboard (metrics, weekly bar chart, monthly trend, category donut, recent workouts, active goals, quick actions)
  - Exercise Library (grid, search, category & difficulty filters, modal details)
  - Workout Logging & History (create form, validation, chronological table, filter/search, edit modal, delete modal)
  - Goal Management (create, status toggle: active/paused/completed, edit, delete)
  - Progress Analytics (7d/30d/all-time views, session counts, minutes, category distribution)
  - Recommendations (rule-based suggestion engine with safety disclosures)
  - User Profile & Settings (name, fitness level, preferred categories, account info)
- [ ] Phase 11: Database seeding script (`npm run seed`) with 24+ exercises, demonstration account & workout logs
- [ ] Phase 12: Automated testing suite (Unit, Integration, System tests)
- [ ] Phase 13: Browser verification & screenshot generation
- [ ] Phase 14: STR Chapter compliance docs, diagrams (Mermaid), User Manual, README, and Viva Guide
