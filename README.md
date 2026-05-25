# Recruit AI

Hire engineers on autopilot with AI-powered resume screening, smart checking, and automated interviews.

## Tech Stack

- **Frontend**: HTML, CSS, vanilla JavaScript
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Auth**: Passport.js (Email/password, Google OAuth 2.0, GitHub OAuth)
- **Sessions**: express-session + connect-mongo

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier)

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Aadil-hussain-786/Recruit_AI.git
   cd Recruit_AI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Fill in your `.env` values:
   - `MONGODB_URI` — your MongoDB connection string
   - `SESSION_SECRET` — a random secret string
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — from [Google Cloud Console](https://console.cloud.google.com/)
   - `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` — from [GitHub Developer Settings](https://github.com/settings/developers)

5. Start the server:
   ```bash
   npm start
   ```

6. Open [http://localhost:3000](http://localhost:3000)

### OAuth Setup

**Google**: Create OAuth 2.0 credentials in Google Cloud Console. Set the authorized redirect URI to `http://localhost:3000/api/auth/google/callback`.

**GitHub**: Create an OAuth App in GitHub Developer Settings. Set the callback URL to `http://localhost:3000/api/auth/github/callback`.

## Project Structure

```
├── public/              # Static frontend files
│   ├── index.html       # Landing page
│   ├── login.html       # Login page
│   ├── signup.html      # Signup page
│   ├── dashboard.html   # Post-login dashboard
│   ├── css/
│   │   ├── style.css    # Main styles
│   │   └── auth.css     # Auth page styles
│   └── js/
│       ├── script.js    # Landing page scripts
│       └── auth.js      # Auth client-side logic
├── server/
│   ├── index.js         # Express app entry point
│   ├── config/
│   │   ├── db.js        # MongoDB connection
│   │   └── passport.js  # Passport strategies
│   ├── models/
│   │   └── User.js      # User model
│   ├── routes/
│   │   └── auth.js      # Auth API routes
│   └── middleware/
│       └── auth.js      # Auth middleware
├── package.json
├── .env.example
└── .gitignore
```

## Auth Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/signup` | Email/password signup |
| POST | `/api/auth/login` | Email/password login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/auth/google` | Start Google OAuth |
| GET | `/api/auth/google/callback` | Google OAuth callback |
| GET | `/api/auth/github` | Start GitHub OAuth |
| GET | `/api/auth/github/callback` | GitHub OAuth callback |
