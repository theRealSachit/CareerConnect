# CareerConnect
### Job and Internship Portal

CareerConnect is a full-stack MERN application connecting students with recruiters through a centralized job and internship platform. Students can explore opportunities, apply for jobs and track application statuses, while recruiters can publish job listings and manage applicants.

---

## Live Demo

- **Live Application:** https://careerconnect-frontend-ln3h.onrender.com/
- **Backend API:** https://careerconnect-api-k9ww.onrender.com/
- **GitHub Repository:** https://github.com/theRealSachit/CareerConnect

---

## Features

### Student Portal
- Student registration and login.
- Browse available jobs and internships.
- Search jobs by title, company and location.
- Filter and sort job listings.
- View detailed job descriptions and requirements.
- Apply for job opportunities with a cover letter.
- Prevent duplicate applications.
- Track application history and status.
- Personalized student dashboard.

### Recruiter Portal
- Recruiter registration and login.
- Recruiter dashboard.
- Create and publish job listings.
- Edit and delete posted jobs.
- View applicants for individual jobs.
- Update application statuses.
- Manage recruitment activities.

### General Features
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected routes.
- Responsive React interface.
- REST API integration.
- MongoDB database integration.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Requests | Axios |
| Icons | Lucide React |
| Version Control | Git, GitHub |
| Deployment | Render |

---

## Project Structure

```text
CareerConnect/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Database Models

| Model | Purpose |
|---|---|
| User | Stores user accounts and roles |
| Job | Stores job and internship listings |
| Application | Stores applications and their statuses |

---

## Installation and Setup

### Prerequisites
- Node.js and npm
- Git
- MongoDB Atlas account

### 1. Clone Repository

```bash
git clone https://github.com/theRealSachit/CareerConnect.git
cd CareerConnect
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. Access Locally

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

## Deployment

The application is deployed using Render.

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

Production environment variables are configured separately through Render.

---

## Future Enhancements

- Resume upload and management.
- Saved jobs and bookmarks.
- Email notifications.
- Advanced recruiter analytics.
- AI-powered job recommendations.
- Interview scheduling.

---

## Developer

**Sachit Mishra**

B.Tech, Computer Science and Engineering

- GitHub: https://github.com/theRealSachit
- LeetCode: https://leetcode.com/u/theReal_Sachit/

---

## License

This project is licensed under the MIT License.