# Ganesh S — Developer Portfolio

A modern, fully responsive full-stack developer portfolio built with **React.js + Vite** (frontend) and **Node.js + Express** (backend).

---

## Features

- ✅ Sticky navbar with active section highlight and mobile hamburger menu
- ✅ Hero section with animated code editor illustration and CTA buttons
- ✅ About Me with avatar card, floating badges, interest chips, and info grid
- ✅ Skills grouped by category with hover effects
- ✅ Projects showcase with modal details, tech tags, and GitHub/Live Demo links
- ✅ Experience timeline with hackathon and competition entries
- ✅ Certificates gallery with category filters and modal viewer
- ✅ Contact form connected to backend with validation, spam protection, and email auto-reply
- ✅ Framer Motion subtle entrance animations
- ✅ Fully accessible (keyboard navigation, ARIA, focus states)
- ✅ Dark navy footer with social links and Back to Top

---

## Technology Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Axios | HTTP client |
| React Router | Routing |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web framework |
| Nodemailer | Email sending |
| express-validator | Input validation & sanitization |
| express-rate-limit | Spam prevention |
| dotenv | Environment variables |
| cors | CORS configuration |

---

## Project Structure

```
portfolio/
├── README.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── data/
│       │   └── portfolioData.js     ← Edit your content here
│       ├── services/
│       │   └── api.js
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── Button.jsx
│       │   ├── SectionTitle.jsx
│       │   ├── ProjectCard.jsx
│       │   ├── SkillCard.jsx
│       │   ├── CertificateCard.jsx
│       │   ├── ProjectModal.jsx
│       │   └── CertificateModal.jsx
│       └── sections/
│           ├── Hero.jsx
│           ├── About.jsx
│           ├── Skills.jsx
│           ├── Projects.jsx
│           ├── Experience.jsx
│           ├── Certificates.jsx
│           └── Contact.jsx
└── backend/
    ├── server.js
    ├── package.json
    ├── .env.example
    ├── config/
    │   └── email.js
    ├── routes/
    │   └── contact.js
    ├── controllers/
    │   └── contactController.js
    └── middleware/
        ├── validate.js
        └── rateLimiter.js
```

---

## Installation & Setup

### Prerequisites
- Node.js v18+
- npm v9+
- A Gmail account (for contact form email sending)

### 1. Clone or navigate to the project

```bash
cd d:/my_profile/portfolio
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**Configure environment variables:**

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your credentials:

```env
PORT=5000
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:5173
```

> **Important:** Use a [Gmail App Password](https://support.google.com/accounts/answer/185833), not your account password.
> Enable 2-Step Verification → go to Google Account → Security → App Passwords → generate one.

**Start the backend:**

```bash
# Development (with nodemon auto-restart)
npm run dev

# Production
npm start
```

Backend runs on: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

**Start the development server:**

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

The Vite dev proxy automatically forwards `/api/*` requests to the backend — no CORS issues in development.

---

## Customizing Your Content

All portfolio content lives in one file:

```
frontend/src/data/portfolioData.js
```

Edit this file to update:
- Personal info (name, email, LinkedIn, GitHub, resume URL)
- About me description and interests
- Skills and categories
- Projects (name, description, features, tech, links)
- Experience and hackathons
- Certificates

---

## Adding Your Resume

Place your resume PDF at:
```
frontend/public/Ganesh_S_Resume.pdf
```

---

## Backend API

### POST `/api/contact`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello Ganesh, I'd like to work with you..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully! I will get back to you soon."
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation failed. Please check your inputs.",
  "errors": [{ "field": "email", "message": "Please provide a valid email address." }]
}
```

**Rate Limit (429):**
```json
{
  "success": false,
  "message": "Too many messages sent from this IP. Please try again after 15 minutes."
}
```

---

## Deployment

### Frontend → Vercel

1. Push your `frontend/` folder to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Set **Root Directory** to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### Backend → Render

1. Push your `backend/` folder to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set **Root Directory** to `backend`
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `node server.js`
6. Add environment variables in Render dashboard:
   - `PORT=5000`
   - `EMAIL_USER=your_gmail@gmail.com`
   - `EMAIL_PASS=your_app_password`
   - `FRONTEND_URL=https://your-portfolio.vercel.app`
7. Deploy

---

## Development Commands

| Command | Location | Description |
|---|---|---|
| `npm run dev` | `frontend/` | Start Vite dev server |
| `npm run build` | `frontend/` | Build for production |
| `npm run preview` | `frontend/` | Preview production build |
| `npm run dev` | `backend/` | Start backend with nodemon |
| `npm start` | `backend/` | Start backend (production) |

---

## License

MIT © 2026 Ganesh S
