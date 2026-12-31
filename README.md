# JobTrack – Job Application Tracker

A clean, beginner-friendly MERN stack web application for tracking job applications, interview stages, and application statuses from a single dashboard.

> Built for the **Frigga Cloud Labs – Software Developer Intern** technical assessment.

---

## 1. Project Description

**JobTrack** is a personal job application management system built with MongoDB, Express.js, React.js, and Node.js. It provides a simple SaaS-style dashboard where job seekers can record every job they apply to, monitor progress across hiring stages, search and filter applications, and update or remove records easily.

## 2. Problem Statement

When applying to multiple companies at once, job seekers often lose track of application details, applied dates, job descriptions, links, and current hiring stages across spreadsheets, emails, and browser tabs.

## 3. Project Objectives

- Centralize all job applications in one easy-to-use dashboard.
- Provide clear visual counts for each stage of the hiring pipeline.
- Support complete CRUD operations backed by MongoDB and Express REST APIs.
- Keep the codebase clean, readable, and maintainable for a beginner MERN developer.

## 4. Features

- **Dashboard Overview**
  - Displays statistics cards for **Total Applications**, **Applied**, **Assessment**, **Interview**, **Selected**, and **Rejected**.
  - Shows a **Recent Applications** table (latest 5 entries).
- **Add Job Application**
  - Form fields: Company Name (required), Job Role (required), Location, Job Type (`Full-time`, `Internship`, `Contract`), Salary, Applied Date, Application Status, Job Description, and Job URL (optional).
  - Client-side and server-side validation with clear inline error messages.
- **View Job Applications**
  - Clean responsive table with columns: Company Name, Job Role, Location, Applied Date, Status, and Actions.
  - Clicking a company name or view icon opens a detail modal showing job type, salary, job description, and clickable job URL.
- **Update Application**
  - Dedicated edit page pre-filled with existing data from MongoDB.
- **Delete Application**
  - Confirmation modal shown before permanently deleting an application.
- **Search & Filter**
  - Case-insensitive search by **Company Name** or **Job Role** (via backend query parameter `?search=`).
  - Status filter for **Applied**, **Assessment**, **Interview**, **Selected**, **Rejected**, or **All** (via `?status=`).
- **User Experience**
  - Dismissible success and error banners.
  - Loading spinners during API requests.
  - Helpful empty states for zero applications or no matching search/filter results.
  - Responsive layout with a collapsible mobile navigation sidebar.

## 5. Technologies Used

**Frontend**
- React.js (Vite)
- JavaScript (ES6+)
- HTML5 & CSS3 (custom responsive stylesheet, inline SVG icons)
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- CORS & dotenv

**Database**
- MongoDB
- Mongoose

**Tools**
- Git & GitHub
- Code0 VS Code Extension

## 6. Application Architecture

```text
React Frontend (Vite, port 5173)
        │
        │  HTTP / JSON requests via Axios (jobService.js)
        ▼
Express Backend API (Node.js, port 5000)
        │
        ├── Routes (jobRoutes.js)
        ├── Controllers (jobController.js)
        ├── Error Middleware (errorMiddleware.js)
        └── Mongoose Model (Job.js)
        │
        ▼
MongoDB Database (collection: "jobs")
```

- **Frontend (`client/`)** handles UI, forms, routing, search/filter inputs, and dashboard statistics.
- **API Service (`client/src/services/jobService.js`)** keeps all Axios HTTP calls in one place.
- **Backend (`server/`)** separates database connection (`config/`), schema validation (`models/`), business logic (`controllers/`), URL routing (`routes/`), and error handling (`middleware/`).

## 7. Folder Structure

```text
jobtrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AlertBanner.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Icons.jsx
│   │   │   ├── JobDetailModal.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── JobTable.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── AddApplicationPage.jsx
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── EditApplicationPage.jsx
│   │   ├── services/
│   │   │   └── jobService.js
│   │   ├── utils/
│   │   │   └── jobHelpers.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── jobController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## 8. MongoDB Database Structure

Collection name: **`jobs`**

| Field | Type | Required | Default / Validation |
| --- | --- | --- | --- |
| `companyName` | String | Yes | Trimmed, max 100 chars |
| `jobRole` | String | Yes | Trimmed, max 100 chars |
| `location` | String | No | `""`, max 100 chars |
| `jobType` | String | No | `"Full-time"` (`Full-time`, `Internship`, `Contract`) |
| `salary` | String | No | `""`, max 60 chars |
| `appliedDate` | Date | No | Current date (`Date.now`) |
| `status` | String | No | `"Applied"` (`Applied`, `Assessment`, `Interview`, `Selected`, `Rejected`) |
| `description` | String | No | `""`, max 2000 chars |
| `jobUrl` | String | No | `""`, must start with `http://` or `https://` |
| `createdAt` | Date | Auto | Managed by Mongoose `timestamps: true` |
| `updatedAt` | Date | Auto | Managed by Mongoose `timestamps: true` |

## 9. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check if API server is running | `200 OK` |
| `POST` | `/api/jobs` | Create a new job application | `201 Created` |
| `GET` | `/api/jobs` | Get all applications (supports `?search=` and `?status=`) | `200 OK` |
| `GET` | `/api/jobs/:id` | Get a single application by MongoDB ID | `200 OK` |
| `PUT` | `/api/jobs/:id` | Update an existing application | `200 OK` |
| `DELETE` | `/api/jobs/:id` | Delete an application | `200 OK` |

**Example `POST /api/jobs` Request Body**

```json
{
  "companyName": "Frigga Cloud Labs",
  "jobRole": "Software Developer Intern",
  "location": "Remote",
  "jobType": "Internship",
  "salary": "₹20,000/month",
  "appliedDate": "2026-12-31",
  "status": "Applied",
  "description": "MERN stack internship technical assessment.",
  "jobUrl": "https://example.com/careers/intern"
}
```

**Common Error Status Codes**
- `400 Bad Request` – Missing required fields, invalid status/jobType enum, invalid URL, malformed JSON, or invalid MongoDB ID format.
- `404 Not Found` – Job application ID does not exist or route not found.
- `500 Internal Server Error` – Unexpected server error.

## 10. Installation Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster connection string
- Git

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Punith-ls/Job-Tracker.git
   cd Job-Tracker
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

## 11. Environment Variable Setup

Never commit real `.env` files to GitHub. Copy the provided example files and update the values locally.

**Backend (`server/.env`)** — copy from `server/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
CLIENT_URL=http://localhost:5173
```
If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

**Frontend (`client/.env`)** — copy from `client/.env.example`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 12. How to Run Frontend and Backend

Open two terminal windows inside the `jobtrack/` directory.

**Terminal 1 – Start Backend Server**
```bash
cd server
npm run dev
```
The API will start at `http://localhost:5000` (after connecting to MongoDB).

**Terminal 2 – Start Frontend Dev Server**
```bash
cd client
npm run dev
```
Open `http://localhost:5173` in your browser.

For a production frontend build:
```bash
cd client
npm run build
```

## 13. Screenshots

### Dashboard Overview

![JobTrack dashboard overview](docs/dashboard.png)

This screenshot is a static preview; a hosted live demo is not currently available.

## 14. Testing Details

> **Status:** Automated/live runtime testing has **not yet been executed** because Node.js and MongoDB were not available in the initial scaffolding environment. Complete the checklist below after installing Node.js and MongoDB locally, and record your actual results.

| # | Test Case | Expected Result | Status |
| --- | --- | --- | --- |
| 1 | Add a new valid application | Saved in MongoDB, `201 Created`, appears in list and dashboard | Pending local test |
| 2 | View all applications | All stored documents displayed cleanly in table | Pending local test |
| 3 | Update an existing application | Changes saved via `PUT /api/jobs/:id` and reflected immediately | Pending local test |
| 4 | Delete an application | Confirmation modal shown; confirmed delete removes record | Pending local test |
| 5 | Search by company name or role | Matching applications returned (case-insensitive) | Pending local test |
| 6 | Filter by status | Only jobs matching selected status are shown | Pending local test |
| 7 | Dashboard statistics | Counts for Total, Applied, Assessment, Interview, Selected, Rejected match DB records | Pending local test |
| 8 | Invalid form submissions | Empty required fields or invalid Job URL show inline errors | Pending local test |
| 9 | Backend API errors | Invalid ID returns `400`, missing ID returns `404`, UI shows error banner | Pending local test |
| 10 | MongoDB connection error | Server logs clear error message and exits cleanly instead of hanging | Pending local test |

## 15. Known Limitations

- **No authentication / multi-user accounts:** Designed as a single-user personal tracker to keep the codebase focused and interview-friendly.
- **No pagination:** Fetches all matching jobs in a single request; fine for personal job tracking, though large datasets would benefit from pagination.
- **Client-side dashboard stats calculation:** Statistics are calculated in React from the `GET /api/jobs` response rather than via a MongoDB aggregation endpoint.
- **Manual date entry:** No built-in calendar reminders or email notifications for upcoming interviews.
- **Search query debouncing:** Uses a simple 250ms timeout; fast typing triggers a request only after pausing.

## 16. AI Development Experience – Code0

I used the Code0 VS Code extension as a development assistant to plan features, work through implementation details, and understand the code as the project grew. I reviewed its suggestions and kept the changes that fit the project.

1. **Planning the MERN structure:** I used Code0 to think through how to separate the React client, Express API, MongoDB model, and routes. That structure is reflected in the `client/` and `server/` directories.
2. **Building the job application API:** I asked Code0 for help shaping the create, read, update, and delete flows and handling validation. The resulting API uses Express routes, controller functions, and a Mongoose model.
3. **Creating the dashboard and application forms:** I used Code0 to help develop the React pages and reusable UI components for the dashboard, application list, add/edit forms, and detail views.
4. **Adding search, filters, and status summaries:** I used Code0 to work through filtering applications by company or role and status, and presenting application counts on the dashboard. I reviewed the client requests and corresponding API query handling together.

Code0 accelerated implementation and helped me explore options; I remained responsible for reviewing and integrating the code. Automated and live runtime testing has not yet been completed, as noted above.
