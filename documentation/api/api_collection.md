# FitTrack Postman / REST API Collection
## Base URL: http://localhost:5000/api

### 1. Health Check
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/health`
- **Expected Status:** `200 OK`

### 2. Authentication
#### Register User
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Body (JSON):**
  ```json
  {
    "name": "Simran Arora",
    "email": "simran.test@example.com",
    "password": "Password123!"
  }
  ```
- **Expected Status:** `201 Created`

#### Login User
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "demo.fittrack@example.com",
    "password": "DemoPass123!"
  }
  ```
- **Expected Status:** `200 OK`

#### Get Current User (Protected)
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/auth/me`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`

### 3. Exercises
#### Get All Exercises (with optional search/filters)
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/exercises?category=Cardio&difficulty=Beginner`

#### Get Single Exercise
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/exercises/:id`

### 4. Workouts (Protected)
#### Get Workout History
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/workouts`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`

#### Create Workout Log
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/workouts`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`
- **Body (JSON):**
  ```json
  {
    "exercise_id": "<EXERCISE_OBJECT_ID>",
    "duration": 30,
    "date": "2026-11-30",
    "notes": "Evening workout session"
  }
  ```

#### Delete Workout
- **Method:** `DELETE`
- **URL:** `http://localhost:5000/api/workouts/:id`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`

### 5. Goals (Protected)
#### Create Goal
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/goals`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`
- **Body (JSON):**
  ```json
  {
    "target": "Complete 15 workouts this month",
    "start_date": "2026-11-30",
    "status": "Active"
  }
  ```

#### Update Goal Status
- **Method:** `PATCH`
- **URL:** `http://localhost:5000/api/goals/:id/status`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`
- **Body (JSON):**
  ```json
  {
    "status": "Completed"
  }
  ```

### 6. Analytics & Dashboard (Protected)
#### Dashboard Aggregations
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/dashboard`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`

#### Progress Metrics
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/progress?timeframe=30days`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`

#### Recommendations
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/recommendations`
- **Headers:** `Authorization: Bearer <JWT_TOKEN>`
