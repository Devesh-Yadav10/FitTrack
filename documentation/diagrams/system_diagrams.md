# Academic System Architecture and Design Diagrams (Mermaid)
## FitTrack – A Personalized Fitness and Health Tracking System (BCA-311)

### 1. Three-Tier System Architecture
```mermaid
flowchart TD
    subgraph Presentation_Layer["Presentation Layer (Client)"]
        UI["React.js + Tailwind CSS UI"]
        Router["React Router DOM Navigation"]
        Context["AuthContext & ToastContext"]
        Charts["Recharts Visualizations & Lucide Icons"]
    end

    subgraph Application_Layer["Application Processing Layer (Backend)"]
        Express["Express.js Web Server (Port 5000)"]
        Middleware["JWT Auth Middleware & Rate Limiters"]
        Validators["Input Validation (express-validator)"]
        Controllers["Controllers: Auth, Goals, Exercises, Workouts, Analytics"]
        RecEngine["Rule-Based Recommendation Engine"]
    end

    subgraph Data_Layer["Database Storage Layer"]
        Mongoose["Mongoose ODM Models"]
        MongoDB[("MongoDB Database (Local / Atlas / In-Memory)")]
        Col_User["User Collection"]
        Col_Goal["Goal Collection"]
        Col_Ex["Exercise Collection"]
        Col_Work["Workout Collection"]
        Col_Prog["Progress Collection"]
    end

    UI --> Router --> Context --> Charts
    Context -->|HTTP / JSON via Axios| Express
    Express --> Middleware --> Validators --> Controllers --> RecEngine
    Controllers --> Mongoose --> MongoDB
    MongoDB --- Col_User
    MongoDB --- Col_Goal
    MongoDB --- Col_Ex
    MongoDB --- Col_Work
    MongoDB --- Col_Prog
```

---

### 2. Entity-Relationship Diagram (ERD) - 5 Core Entities
```mermaid
erDiagram
    USER ||--o{ GOAL : defines
    USER ||--o{ WORKOUT : logs
    USER ||--o{ PROGRESS : tracks
    EXERCISE ||--o{ WORKOUT : categorized_in

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password_hash
        object profile
        date createdAt
        date updatedAt
    }

    GOAL {
        ObjectId _id PK
        ObjectId user_id FK
        string target
        date start_date
        string status
        string target_type
        number target_value
        string notes
        date createdAt
        date updatedAt
    }

    EXERCISE {
        ObjectId _id PK
        string name UK
        string category
        string difficulty
        string description
        string muscle_group
        string safety_information
        number default_duration
    }

    WORKOUT {
        ObjectId _id PK
        ObjectId user_id FK
        ObjectId exercise_id FK
        number duration
        date date
        string notes
        number sets
        number repetitions
        date createdAt
        date updatedAt
    }

    PROGRESS {
        ObjectId _id PK
        ObjectId user_id FK
        string metric
        number value
        date recorded_date
        date createdAt
        date updatedAt
    }
```

---

### 3. Data Flow Diagram (DFD) Level 0 - Context Diagram
```mermaid
flowchart LR
    User["Registered Athlete / User"]
    FitTrack["FitTrack Core System (BCA-311)"]
    DB[("MongoDB Persistent Database")]

    User -->|"1. Registration / Login Credentials"| FitTrack
    User -->|"2. Workout Log (Exercise, Duration, Notes)"| FitTrack
    User -->|"3. Fitness Goal Targets & Status Updates"| FitTrack
    User -->|"4. Filter Parameters (Category, Difficulty, Dates)"| FitTrack

    FitTrack -->|"A. JWT Token & Authenticated Session"| User
    FitTrack -->|"B. Dashboard Analytics & Summary Cards"| User
    FitTrack -->|"C. Chronological Workout History"| User
    FitTrack -->|"D. Rule-Based Exercise Suggestions"| User

    FitTrack <-->|"Read / Write Operations (User, Goal, Exercise, Workout, Progress)"| DB
```

---

### 4. Data Flow Diagram (DFD) Level 1
```mermaid
flowchart TD
    User(["User"])

    subgraph Processes
        P1["1.0 User Authentication & Profile"]
        P2["2.0 Exercise Catalog Browsing"]
        P3["3.0 Workout Session Logging"]
        P4["4.0 Goal Tracking & Status Lifecycle"]
        P5["5.0 Analytics Computation & Aggregation"]
        P6["6.0 Suggestion Engine"]
    end

    subgraph DataStores
        D1[("D1: Users")]
        D2[("D2: Exercises")]
        D3[("D3: Workouts")]
        D4[("D4: Goals")]
        D5[("D5: Progress")]
    end

    User -->|Sign In / Profile Edits| P1
    P1 <--> D1

    User -->|Search & Category Filters| P2
    P2 <--> D2

    User -->|Log Activity Session| P3
    P3 <--> D3
    P3 -->|Sync Minutes & Counts| D5

    User -->|Create / Pause / Complete| P4
    P4 <--> D4

    D3 & D4 & D5 --> P5
    P5 -->|Dashboard Metrics & Charts| User

    D1 & D2 & D4 --> P6
    P6 -->|Goal-Aligned Recommendations| User
```

---

### 5. Workout Logging Input Validation Flowchart
```mermaid
flowchart TD
    Start(["Start: User Submits Workout Form"]) --> CheckAuth{"Is Request Authenticated via Bearer Token?"}
    CheckAuth -- No --> Err401["Return 401 Unauthorized Response"]
    CheckAuth -- Yes --> CheckExercise{"Does Selected Exercise ID Exist in Exercise Collection?"}
    
    CheckExercise -- No --> ErrEx["Return 404: Invalid Exercise Reference"]
    CheckExercise -- Yes --> CheckDuration{"Is Duration Numeric and > 0?"}
    
    CheckDuration -- No --> ErrDur["Return 400: Duration Must Exceed 0 Minutes"]
    CheckDuration -- Yes --> CheckDate{"Is Workout Date <= Current Date?"}
    
    CheckDate -- No --> ErrDate["Return 400: Workout Cannot Occur in Future"]
    CheckDate -- Yes --> SaveDB["Insert Record into Workouts Collection"]
    
    SaveDB --> SyncProg["Recalculate & Sync Progress Collection (Total Minutes & Session Count)"]
    SyncProg --> Success["Return 201 Created JSON with Populated Exercise Attributes"]
    Success --> End(["End: Dashboard Refetches Updated Metrics"])
```
