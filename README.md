colors # CampusGigs

**Tagline:** *Your Campus. Your Skills. Your Earnings.*

> **Complete Beginner-Friendly MERN Stack College Project**  
> All core features are implemented and ready: Authentication, Student Profiles, Gig Marketplace, Project Requirements, Proposals, Orders, and Reviews!

---

## A. Project Introduction

### Project Name
**CampusGigs** — A Micro-Freelancing Marketplace Exclusively for College Students.

### Project Description
CampusGigs is a student-focused micro-freelancing web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It allows college students to offer their skills (such as graphic design, web development, video editing, notes formatting, and coding help), post project requirements, submit proposals, manage orders, and earn ratings after completing work.

Users register separately as either a **student** (offering gigs or applying to requirements) or a **client** (hiring peers or posting requirements).

### Problem Statement
College students often have valuable technical and creative skills but lack a simple, campus-focused platform to find small paid projects. At the same time, students, clubs, and event teams struggle to find affordable, trusted peers for tasks like designing posters, editing reels, building websites, or preparing presentations.

### Proposed Solution
CampusGigs provides a dedicated campus marketplace where:
1. A student who needs work done posts a **requirement** or orders an existing **gig**.
2. A skilled student submits a **proposal** (or lists a **gig**).
3. When the client accepts a proposal, an **order** is automatically created.
4. The freelancer delivers the work, the client marks it completed, and leaves a **review**.

### Objectives
- Help students earn money and build a real-world portfolio while in college.
- Make it fast and affordable for students to hire skilled peers on campus.
- Demonstrate a clean, readable, beginner-friendly MERN architecture.

### Target Users
- **Student Freelancers:** Students offering coding, design, writing, tutoring, or editing services.
- **Student Clients:** Students, clubs, and campus groups needing small projects completed.

### Main Features
- Separate Student and Client Registration & Login with password hashing (`bcryptjs`) and `JWT` authentication
- Editable Student Profiles & Public Profiles with Ratings and Skills
- Gig Marketplace (Create, View, Search, Filter by Category, Edit, Delete, Direct Order)
- Requirements Board (Post Requirements, Search, Filter, Apply via Proposal)
- Proposals System (Sent & Received tabs, Prevent Duplicate Proposals, Accept/Reject)
- Order Tracking (Auto-created on Proposal Acceptance or Gig Order, Submit Work, Mark Completed)
- Reviews & Ratings (1–5 star reviews on completed orders displayed on student profiles)

---

## B. Technology Explanation

| Technology | What It Is (Simple English) | Why It Is Used in CampusGigs |
| :--- | :--- | :--- |
| **HTML** | The skeleton/structure of a webpage. | Provides `index.html` where React renders the app. |
| **CSS** | Controls colors, fonts, spacing, and responsive layout. | Makes CampusGigs clean and modern using simple `index.css` styles. |
| **JavaScript** | The programming language of the web. | Powers all React UI logic and Node/Express backend code. |
| **React.js** | A frontend library for building reusable UI components and fast pages. | Powers all 13 pages and 8 reusable components cleanly. |
| **Node.js** | Runs JavaScript outside the browser on a server. | Runs our backend API server. |
| **Express.js** | A Node.js web framework for defining API routes and middleware. | Organizes our routes, middleware, and controllers cleanly. |
| **MongoDB** | A NoSQL document database storing JSON-like records. | Stores `users`, `gigs`, `requirements`, `proposals`, `orders`, and `reviews`. |
| **Mongoose** | Connects Node.js to MongoDB using clear Schemas and Models. | Defines fields, validation, and references (`ObjectId`) across collections. |
| **JWT (JSON Web Token)** | A digitally signed pass given to a student after logging in. | Keeps students logged in and protects private API routes. |
| **Axios** | An HTTP client for sending API requests from React to Express. | Connects all frontend forms and pages to backend endpoints. |

---

## C. Prerequisites

1. **Node.js & npm:** [nodejs.org](https://nodejs.org/)
2. **VS Code:** [code.visualstudio.com](https://code.visualstudio.com/)
3. **Git:** [git-scm.com](https://git-scm.com/)
4. **MongoDB (Local Community Server + MongoDB Compass, OR MongoDB Atlas cloud account)**
5. **Postman (for API testing):** [postman.com/downloads](https://www.postman.com/downloads/)

### Verify Installations in Terminal
```bash
node -v
npm -v
git --version
```

---

## D. Complete Folder Structure

```text
fsdpro/ (CampusGigs)
├── backend/
│   ├── config/
│   │   └── db.js                      # Connects Express to MongoDB (local or Atlas)
│   ├── controllers/
│   │   ├── authController.js          # Register, Login, Logout, Current Student
│   │   ├── userController.js          # View students, Public profile + ratings, Edit profile
│   │   ├── gigController.js           # Create, List/Search/Filter, View, Update, Delete gigs
│   │   ├── requirementController.js   # Post, Browse/Search/Filter, View, Delete requirements
│   │   ├── proposalController.js      # Submit, Prevent duplicates, Accept (-> Order), Reject
│   │   ├── orderController.js         # Order gig, View my orders, Submit work, Complete
│   │   └── reviewController.js        # Add 1-5 star review, Get student reviews
│   ├── middleware/
│   │   └── authMiddleware.js          # Verifies JWT token and sets req.user
│   ├── models/
│   │   ├── User.js                    # "users" collection schema
│   │   ├── Gig.js                     # "gigs" collection schema
│   │   ├── Requirement.js             # "requirements" collection schema
│   │   ├── Proposal.js                # "proposals" collection schema
│   │   ├── Order.js                   # "orders" collection schema
│   │   └── Review.js                  # "reviews" collection schema
│   ├── routes/
│   │   ├── authRoutes.js              # /api/auth/*
│   │   ├── userRoutes.js              # /api/users/*
│   │   ├── gigRoutes.js               # /api/gigs/*
│   │   ├── requirementRoutes.js       # /api/requirements/*
│   │   ├── proposalRoutes.js          # /api/proposals/*
│   │   ├── orderRoutes.js             # /api/orders/*
│   │   └── reviewRoutes.js            # /api/reviews/*
│   ├── .env                           # Private environment settings (not pushed to Git)
│   ├── .env.example                   # Safe template of required .env variables
│   ├── package.json
│   ├── seed.js                        # Seeds demo students, gigs, requirements & reviews locally
│   └── server.js                      # Express app entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Top navigation bar
│   │   │   ├── Footer.jsx             # Bottom site footer
│   │   │   ├── GigCard.jsx            # Reusable gig preview card
│   │   │   ├── StudentCard.jsx        # Reusable student summary card
│   │   │   ├── SearchBar.jsx          # Reusable search input
│   │   │   ├── CategoryFilter.jsx     # Reusable category filter pills
│   │   │   ├── ProfileCard.jsx        # Reusable profile + rating card
│   │   │   └── OrderCard.jsx          # Reusable order + work submission + review card
│   │   ├── context/
│   │   │   └── AuthContext.jsx        # Global login/register/logout state
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Landing page
│   │   │   ├── Register.jsx           # Student registration
│   │   │   ├── Login.jsx              # Student login
│   │   │   ├── ExploreGigs.jsx        # Browse/search/filter gigs
│   │   │   ├── GigDetails.jsx         # Single gig view + Order/Edit/Delete
│   │   │   ├── CreateGig.jsx          # Create or edit a gig
│   │   │   ├── PostRequirement.jsx    # Post a project requirement
│   │   │   ├── BrowseRequirements.jsx # Browse requirements & submit proposals
│   │   │   ├── BrowseStudents.jsx     # Search students by skill, name, or college
│   │   │   ├── MyProposals.jsx        # View received/sent proposals & accept/reject
│   │   │   ├── MyOrders.jsx           # Manage orders, submit work, complete, review
│   │   │   ├── StudentProfile.jsx     # Public student profile, gigs & reviews
│   │   │   ├── EditProfile.jsx        # Edit bio, skills, department, year
│   │   │   └── Dashboard.jsx          # Student overview & quick actions
│   │   ├── services/
│   │   │   └── api.js                 # Central Axios instance + shared CATEGORIES
│   │   ├── App.jsx                    # Router configuration
│   │   ├── main.jsx                   # React root mount
│   │   └── index.css                  # Plain CSS styling
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## E. MongoDB Setup (Local Storage OR MongoDB Atlas Cloud)

### Understanding MongoDB Concepts
- **What is MongoDB?** A NoSQL document database that stores data in flexible JSON-like documents.
- **Database:** The container for all project collections (`CampusGigs`).
- **Collection:** A group of related documents (like a SQL table): `users`, `gigs`, `requirements`, `proposals`, `orders`, `reviews`.
- **Document:** One single record inside a collection (e.g., one student inside `users`).
- **ObjectId:** A unique 24-character ID automatically generated by MongoDB for `_id` and used to link collections (e.g., `freelancer` in a `Gig` references a `User` `_id`).
- **Why Mongoose?** Provides schemas, field validation, and easy `async/await` methods (`find`, `create`, `populate`).
- **How MongoDB connects to Node.js:** `backend/config/db.js` calls `mongoose.connect(process.env.MONGO_URI)`.

### Option 1: Local MongoDB Storage (On Your Computer)
When MongoDB Community Server is running locally on your computer:
1. Set `MONGO_URI=mongodb://127.0.0.1:27017/CampusGigs` in `backend/.env`.
2. Optional: Load 5 demo students, 6 gigs, 3 requirements, and sample reviews by running:
   ```bash
   cd backend
   npm run seed
   ```
   *(All demo student accounts use password `password123`, e.g., `aarav@campus.edu`, `priya@campus.edu`.)*
3. **How to view your local data visually (MongoDB Compass):**
   - Open **MongoDB Compass** from your Windows Start Menu.
   - Click **New Connection**, enter `mongodb://127.0.0.1:27017`, and click **Connect**.
   - Click **CampusGigs** on the left sidebar to inspect `users`, `gigs`, `requirements`, `proposals`, `orders`, and `reviews`.
4. **How to view your local data in Terminal (`mongosh`):**
   ```bash
   mongosh "mongodb://127.0.0.1:27017/CampusGigs"
   show collections
   db.users.find().pretty()
   db.gigs.find().pretty()
   ```

### Option 2: MongoDB Atlas Setup – Step by Step (Cloud)
1. Open [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account.
2. Create a **Project** (`CampusGigs`) and an **M0 Free** cluster.
3. Go to **Database Access** -> **Add New Database User** with a username and password.
4. Go to **Network Access** -> **Add IP Address** -> add your current IP (or `0.0.0.0/0` for demo flexibility).
5. Click **Connect** -> **Drivers** -> copy the connection string.
6. Replace `<username>` and `<password>` with your database user's credentials, and add `/CampusGigs` before `?`.
7. Paste it as `MONGO_URI=...` in `backend/.env`.
8. Start the backend (`cd backend` -> `npm run dev`) and verify `MongoDB Connected` appears.
9. View records anytime in **MongoDB Atlas -> Browse Collections -> CampusGigs**.

> **Never expose real Atlas passwords or `backend/.env` publicly.**

---

## F. Environment Variables

`.env` stores private configuration (`PORT`, `MONGO_URI`, `JWT_SECRET`) outside source code. It is ignored by `.gitignore` so secrets never reach GitHub.

### `backend/.env.example`
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
- `PORT`: Backend server port (`5000`).
- `MONGO_URI`: Local (`mongodb://127.0.0.1:27017/CampusGigs`) or MongoDB Atlas URI.
- `JWT_SECRET`: A long random secret string generated via `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

---

## G. Installation and Setup

1. **Install backend packages:**
   ```bash
   cd backend
   npm install
   ```
2. **Install frontend packages (second terminal):**
   ```bash
   cd frontend
   npm install
   ```
3. **Verify `backend/.env`** has `PORT=5000`, `MONGO_URI`, and `JWT_SECRET`.
4. **Start the backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```
   Runs on **`http://localhost:5000`**.
5. **Start the frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```
   Runs on **`http://localhost:5173`**.

---

## H. How to Start the Project (Daily Checklist)

1. Open VS Code -> open the `fsdpro` folder.
2. Open Terminal 1 -> `cd backend` -> `npm run dev` (confirm `MongoDB Connected`).
3. Open Terminal 2 -> `cd frontend` -> `npm run dev`.
4. Open `http://localhost:5173` in your browser.

---

## I. How to Stop the Project

1. Click inside each running terminal and press **`Ctrl + C`**.
2. Confirm the servers have stopped and close the terminals if desired.
3. Your saved data remains safely stored in MongoDB!

---

## J. How the Application Works

```text
USER (Browser)
  ↓
REACT FRONTEND (Pages & Components)
  ↓
AXIOS API REQUEST (services/api.js + JWT Bearer Token)
  ↓
EXPRESS ROUTE (routes/*.js)
  ↓
MIDDLEWARE (authMiddleware.protect)
  ↓
CONTROLLER (controllers/*.js)
  ↓
MONGOOSE MODEL (models/*.js)
  ↓
MONGODB DATABASE (Local or Atlas)
```

- **Registration & Login:** Form submits to `/api/auth/register` or `/api/auth/login` -> `bcryptjs` hashes/checks password -> returns JWT token stored in `localStorage`.
- **Gig Creation & Direct Order:** Freelancer publishes via `POST /api/gigs`; client orders via `POST /api/orders/gig/:gigId`.
- **Requirements → Proposals → Order:** Client posts `POST /api/requirements` -> freelancer applies `POST /api/proposals` (duplicate check enforced) -> client accepts `PATCH /api/proposals/:id/accept`, automatically creating an `Order` -> freelancer submits work `PATCH /api/orders/:id/submit` -> client completes `PATCH /api/orders/:id/complete` and rates via `POST /api/reviews`.

---

## K. API Documentation

- **GET**: Retrieve data | **POST**: Create data | **PUT**: Update full resource | **PATCH**: Update specific status/fields | **DELETE**: Remove data

| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API & database health check | No |
| `POST` | `/api/auth/register` | Register a new student | No |
| `POST` | `/api/auth/login` | Log in & receive JWT | No |
| `POST` | `/api/auth/logout` | Log out session | No |
| `GET` | `/api/auth/me` | Get current student profile | Yes |
| `GET` | `/api/users` | List/search students | No |
| `GET` | `/api/users/:id` | Get student profile, gigs & reviews | No |
| `PUT` | `/api/users/profile` | Update own profile | Yes |
| `GET` | `/api/gigs` | List/search/filter gigs | No |
| `GET` | `/api/gigs/:id` | View single gig details | No |
| `POST` | `/api/gigs` | Create a new gig | Yes |
| `PUT` | `/api/gigs/:id` | Update own gig | Yes (Owner) |
| `DELETE` | `/api/gigs/:id` | Delete own gig | Yes (Owner) |
| `GET` | `/api/requirements` | Browse/search/filter requirements | No |
| `GET` | `/api/requirements/:id` | View requirement details | No |
| `POST` | `/api/requirements` | Post a requirement | Yes |
| `DELETE` | `/api/requirements/:id` | Delete own requirement | Yes (Owner) |
| `POST` | `/api/proposals` | Submit a proposal | Yes |
| `GET` | `/api/proposals/my` | View sent proposals | Yes |
| `GET` | `/api/proposals/received` | View received proposals | Yes |
| `PATCH` | `/api/proposals/:id/accept` | Accept proposal & create order | Yes (Client) |
| `PATCH` | `/api/proposals/:id/reject` | Reject proposal | Yes (Client) |
| `POST` | `/api/orders/gig/:gigId` | Place order from a gig | Yes |
| `GET` | `/api/orders/my` | View orders (client & freelancer) | Yes |
| `PATCH` | `/api/orders/:id/submit` | Submit completed work | Yes (Freelancer) |
| `PATCH` | `/api/orders/:id/complete` | Mark order completed | Yes (Client) |
| `POST` | `/api/reviews` | Add rating (1–5) & comment | Yes (Client) |
| `GET` | `/api/reviews/user/:userId` | Get reviews for a student | No |

---

## L. Testing Using Postman

1. Open **Postman** -> **New -> HTTP Request**.
2. Enter URL (e.g., `http://localhost:5000/api/auth/register`), choose HTTP method (`POST`), select **Body -> raw -> JSON**, and click **Send**.
3. For protected routes, open **Authorization -> Bearer Token**, paste the `token` from `/api/auth/login`, and send.

- **Register (`POST /api/auth/register`):**
  `{"name":"Aarav Sharma","email":"aarav@college.edu","password":"password123","college":"ABC Tech","department":"CSE","year":"3rd Year"}`
- **Login (`POST /api/auth/login`):**
  `{"email":"aarav@college.edu","password":"password123"}`
- **Create Gig (`POST /api/gigs` with Bearer Token):**
  `{"title":"Modern Club Logo Design","description":"2 concepts + PNG/SVG","category":"Graphic Design","price":350,"deliveryDays":2,"skills":"Figma, Illustrator"}`
- **View Gigs (`GET /api/gigs`):** Returns all stored gigs.

---

## M. Common Errors and Solutions

- **MongoDB connection error:** Ensure MongoDB service is running (local) or `MONGO_URI` in `backend/.env` is valid.
- **Invalid MongoDB password:** Re-check your database user password in Atlas or use local `mongodb://127.0.0.1:27017/CampusGigs`.
- **IP not allowed:** Add your IP or `0.0.0.0/0` in Atlas -> Network Access.
- **Port already in use:** Stop existing node processes (`Ctrl + C`) before running `npm run dev`.
- **`npm install` / Module not found:** Run `npm install` inside the exact folder (`backend` or `frontend`).
- **JWT errors:** Ensure `JWT_SECRET` is set in `backend/.env`; log out and log back in to get a fresh token.
- **CORS errors:** Confirm `app.use(cors())` is active in `backend/server.js` and backend is running on port `5000`.
- **Frontend cannot connect to backend:** Start the backend server first (`http://localhost:5000`).
- **Missing environment variables:** Copy `backend/.env.example` to `backend/.env` and fill in values.

---

## N. Project Demonstration Guide

1. Open **CampusGigs** at `http://localhost:5173`.
2. Register Student A (e.g., a designer) and edit their profile with skills and bio.
3. Create a Gig (e.g., *Logo Design for College Clubs*).
4. Log out, register Student B (a client) in the browser or an incognito window.
5. Browse Gigs as Student B, search/filter by category, and view Student A's gig.
6. Post a Requirement as Student B (e.g., *Need TechFest Poster*).
7. Log back in as Student A, browse Requirements, and submit a Proposal.
8. Log in as Student B, open **Proposals -> Received**, and click **Accept & Create Order**.
9. Open **Orders** as Student A and click **Submit Work** with a delivery note/link.
10. Open **Orders** as Student B, click **Mark Order as Completed**, and leave a **5-star Review**.
11. Open Student A's **Public Profile** to show the updated rating and review.
12. Open **MongoDB Compass** (local) or **MongoDB Atlas** to show all 6 collections (`users`, `gigs`, `requirements`, `proposals`, `orders`, `reviews`).

---

## O. Viva Preparation (32 Quick Q&As)

1. **What does MERN stand for?** MongoDB, Express.js, React.js, Node.js.
2. **Why choose MERN?** Both frontend and backend use JavaScript, with JSON flowing end to end.
3. **What is CampusGigs?** A micro-freelancing marketplace exclusively for college students.
4. **Can one student be both client and freelancer?** Yes, one account supports both roles.
5. **What is React.js?** A frontend library for building reusable UI components and single-page apps.
6. **What is JSX?** JavaScript XML—allows writing HTML-like UI inside React components.
7. **What is React Router DOM?** Enables multi-page navigation (`/gigs`, `/orders`) without full page reloads.
8. **What is Context API?** Built-in React state sharing used in `AuthContext.jsx` for login state.
9. **What is Axios?** HTTP client connecting React to Express APIs (`services/api.js`).
10. **What is Node.js?** Server-side JavaScript runtime built on Chrome's V8 engine.
11. **What is Express.js?** Minimalist Node.js framework for routes, middleware, and REST APIs.
12. **What is a REST API?** Communication using standard HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) and JSON.
13. **Difference between `GET` and `POST`?** `GET` fetches data; `POST` creates new data.
14. **Difference between `PUT` and `PATCH`?** `PUT` updates a whole record (like Edit Gig); `PATCH` updates part/status (like Accept Proposal).
15. **What does `DELETE` do?** Removes a record from MongoDB (like deleting own gig).
16. **What is Middleware?** Code running before a controller, such as `protect` verifying the JWT.
17. **Difference between Routes and Controllers?** Routes map URLs; Controllers hold the business logic.
18. **What is CORS?** Allows `localhost:5173` (frontend) to call `localhost:5000` (backend).
19. **What is MongoDB?** A NoSQL database storing JSON-like documents inside collections.
20. **What is a Collection and a Document?** Collection = table of records; Document = single record.
21. **What is an `ObjectId`?** Unique 24-character ID used for `_id` and linking related documents.
22. **What is Mongoose?** ODM library that enforces schemas and simplifies MongoDB queries.
23. **What is `.populate()` in Mongoose?** Replaces a referenced `ObjectId` (like `freelancer`) with actual student fields (`name`, `college`).
24. **What is CRUD?** Create, Read, Update, Delete.
25. **How are passwords secured?** Hashed with `bcryptjs` before saving—never stored as plain text.
26. **How is login verified?** `bcrypt.compare()` checks entered password against the stored hash.
27. **What is JWT?** JSON Web Token—a signed token proving a student's identity across requests.
28. **Where is JWT stored?** In browser `localStorage` and sent via `Authorization: Bearer <token>`.
29. **How do you prevent duplicate proposals?** Checked in `proposalController.js` and enforced by a unique index on `(requirement, freelancer)` in `Proposal.js`.
30. **What happens when a proposal is accepted?** Proposal becomes `accepted`, others become `rejected`, requirement becomes `assigned`, and an `Order` is created automatically.
31. **What is `.env`?** Stores secret keys (`MONGO_URI`, `JWT_SECRET`) safely outside Git.
32. **What is `async/await`?** Clean JavaScript syntax for asynchronous database and API calls.
33. **What is MongoDB vs SQL?** SQL databases (like MySQL/PostgreSQL) store data in rigid tables and rows with fixed columns; MongoDB stores flexible JSON-like documents in collections and scales easily with JavaScript/Node.js.
34. **What are React Hooks (`useState`, `useEffect`, `useContext`)?** `useState` stores component state (like form inputs), `useEffect` runs side effects (like fetching gigs on page load), and `useContext` reads shared global state (like the logged-in student in `AuthContext`).
35. **What are REST principles?** Stateless client-server communication using clear resource URLs (`/api/gigs`, `/api/orders`), standard HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and standard HTTP status codes (`200`, `201`, `400`, `401`, `404`).

---

## P. Future Enhancements

- **Real-Time Chat:** Live messaging between client and freelancer via Socket.IO.
- **Online Payments:** Integrated campus escrow payments using Razorpay or Stripe.
- **AI Skill Matching:** Recommending relevant gigs and requirements based on student skills.
- **Team Projects:** Multi-student collaboration on larger college or startup projects.
- **Campus Leaderboard:** Highlighting top-rated student freelancers by department.
- **Advanced Analytics:** Visual earnings and project completion charts on the dashboard.

