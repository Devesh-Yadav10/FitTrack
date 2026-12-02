# FitTrack User Manual
## Guide to Using FitTrack – A Personalized Fitness and Health Tracking System

### 1. Landing Page & Getting Started
- Navigate to [http://localhost:5173](http://localhost:5173).
- View feature highlights, technology details, and project academic information.
- Click **"Sign In"** or **"Get Started"** to create a personal account.

### 2. User Authentication
- **Registration (`/register`):** Enter full name, unique email, and password (minimum 6 characters). Passwords are securely hashed on the server with bcryptjs before being saved to MongoDB.
- **Login (`/login`):** Enter registered credentials. For demonstration and examination purposes, click the **"Fill Demonstration Account"** button to automatically populate `demo.fittrack@example.com` and log in immediately.
- **Session Protection:** All dashboard and data routes are protected via JWT tokens. Logging out immediately clears the token from client state.

### 3. Main Dashboard (`/dashboard`)
- **Personalized Header:** Welcomes the authenticated user by name.
- **Summary Metrics Cards:**
  - *Total Workouts:* Actual count of sessions from MongoDB.
  - *Recorded Duration:* Aggregated minutes and hours.
  - *Active Goals:* Current targets in progress.
  - *Completed Goals:* Accomplished milestones.
- **Visual Analytics:**
  - *Weekly Activity:* 7-day bar chart showing daily workout durations.
  - *Exercise Category Distribution:* Interactive donut chart showing Cardio, Strength, Flexibility, and Core breakdown.
- **Quick Actions:** Instant buttons to log a workout or create a goal.

### 4. Exercise Library (`/exercises`)
- Browse 28 original, seeded exercise entries.
- Search by exercise name, description, or target muscle group.
- Filter across categories (`Cardio`, `Strength`, `Flexibility`, `Core`) and difficulty ratings (`Beginner`, `Intermediate`, `Advanced`).
- Click **"View Details"** to inspect instructions, safety advice, and suggested baseline duration.
- Click **"Select"** to immediately pre-fill the workout logging form with that exercise.

### 5. Workout Logging (`/workouts/new`)
- Choose an exercise from the library.
- Input duration in minutes (validated strictly > 0).
- Select workout date (future dates are automatically rejected by validation rules).
- Optionally specify Sets, Repetitions, and qualitative notes.
- Upon clicking **"Save Workout Log"**, the record is saved to MongoDB, the `Progress` collection is synchronized, and the user is redirected to their workout history.

### 6. Workout History (`/workouts`)
- Review all completed workouts in reverse chronological order.
- Filter by category or search through notes.
- Sort by newest, oldest, longest duration, or shortest duration.
- Delete any session with a confirmation dialog. Deletions automatically update dashboard statistics.

### 7. Goal Management (`/goals`)
- Create new fitness targets with target type (Sessions, Total Minutes, Habit Routine) and start dates.
- Filter goals by status: `Active`, `Completed`, or `Paused`.
- Transition goals smoothly between states with single-click actions (`Complete`, `Pause`, `Resume`).
- Delete obsolete goals with confirmation.

### 8. Progress Analytics (`/progress`)
- View aggregated metrics across selectable timeframes: **Last 7 Days**, **Last 30 Days**, or **All Time**.
- Inspect total sessions, accumulated duration, and average session length.
- Review persistent records from the MongoDB `Progress` collection (compliant with Chapter 3 Data Dictionary Table 3.6).

### 9. Goal-Aligned Recommendations (`/recommendations`)
- Receive rule-based suggestions derived from your active goals and training balance.
- Read why each exercise was suggested (e.g. goal alignment or category balance).
- Review safety and non-clinical wellbeing notices.

### 10. User Profile & Settings (`/profile`)
- Update your display name and personal fitness motivation.
- Set self-assessed fitness level (`Beginner`, `Intermediate`, `Advanced`).
- Select preferred activity categories.
- Optional physical attributes (`Age`, `Height`, `Weight`) are stored securely and treated with body neutrality.
