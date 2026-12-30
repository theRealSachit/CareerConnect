# CareerConnect
### Job and Internship Portal

CareerConnect is a full-stack MERN application designed to connect students with recruiters through a centralized job and internship platform. It enables students to discover opportunities, manage professional profiles, submit applications and track their progress, while recruiters can publish job openings and manage candidates.

---

## Live Demo

- **Live Application:** https://careerconnect-frontend-ln3h.onrender.com/
- **Backend API:** https://careerconnect-api-k9ww.onrender.com/
- **GitHub Repository:** https://github.com/theRealSachit/CareerConnect

---

## Features

### Student Portal
- User registration and authentication.
- Personalized student dashboard.
- Profile creation and management.
- Resume upload and management.
- Browse and search job opportunities.
- Filter jobs by location, skills and employment type.
- Apply for jobs and internships.
- Save and bookmark job listings.
- Track application status and history.
- Receive application notifications.

### Recruiter Portal
- Recruiter registration and authentication.
- Company profile management.
- Create, update and delete job listings.
- Manage published opportunities.
- View and filter applicants.
- Access candidate resumes.
- Update application statuses.
- View recruitment statistics.

### Admin Portal
- Centralized administration dashboard.
- Manage student and recruiter accounts.
- Verify recruiter accounts.
- Monitor and moderate job listings.
- Manage platform activity.
- View platform analytics.

### Additional Capabilities
- JWT-based authentication.
- Role-based access control.
- Cloud-based resume storage.
- Real-time notifications.
- Email notifications.
- Responsive user interface.
- Job search, filtering and pagination.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State Management | Context API, TanStack Query |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| File Storage | Cloudinary |
| Real-time Communication | Socket.IO |
| Data Visualization | Recharts |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

---

## Project Architecture

```text
CareerConnect/
│
├── client/                     # React Frontend
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── context/
│       ├── hooks/
│       ├── services/
│       ├── routes/
│       └── utils/
│
├── server/                     # Node.js Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── sockets/
│   ├── tests/
│   ├── app.js
│   └── server.js
│
├── docs/                       # Project Documentation
├── .gitignore
├── README.md
└── package.json
```

---

## Database Design

The application uses MongoDB with Mongoose for data modeling and database operations.

| Collection | Description |
|---|---|
| Users | User accounts and role information |
| StudentProfiles | Student profiles, education and skills |
| RecruiterProfiles | Recruiter and company information |
| Jobs | Job and internship listings |
| Applications | Student applications and status history |
| SavedJobs | Bookmarked job opportunities |
| Notifications | User notifications |

Additional collections may be introduced for authentication sessions, verification tokens and administrative audit logs.

---

## Authentication and Security

- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Protected API endpoints.
- Backend request validation.
- Secure environment variable management.
- API rate limiting.
- HTTP security headers.
- File upload validation.
- Centralized error handling.

---

## Installation and Setup

### Prerequisites

Ensure the following tools are installed:

- Node.js and npm
- Git
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd CareerConnect
```

### 2. Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the `server` directory.

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client

npm install
```

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

### 4. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| API Base URL | http://localhost:5000/api/v1 |

---

## Screenshots

Application screenshots will be added as development progresses.

| Page | Description |
|---|---|
| Landing Page | Main platform interface |
| Student Dashboard | Student profile and application overview |
| Recruiter Dashboard | Job and applicant management |
| Admin Dashboard | Platform administration |
| Job Details | Job information and application interface |

---

## Testing

The application will include testing for:

- User registration and authentication.
- Role-based authorization.
- Job creation and management.
- Job search and filtering.
- Application submission.
- Duplicate application prevention.
- Recruiter applicant management.
- Protected routes and API permissions.

---

## Future Enhancements

- AI-powered job recommendations.
- Resume analysis and skill matching.
- Interview scheduling.
- Advanced recruitment analytics.
- Candidate-job compatibility scoring.
- Enhanced notification system.

---

## Developer

**Sachit Mishra**

B.Tech, Computer Science and Engineering

- GitHub: [theRealSachit](https://github.com/theRealSachit)
- LeetCode: [theReal_Sachit](https://leetcode.com/u/theReal_Sachit/)

---

## License

This project is licensed under the MIT License.

