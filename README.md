# Recruit AI

AI-powered hiring platform that automates resume screening, smart checking, and technical interviews.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Authentication**: [NextAuth.js v5](https://authjs.dev/) (Google, GitHub, Email/Password)
- **Database**: [Prisma](https://www.prisma.io/) + SQLite
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Environment Setup

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Required environment variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | SQLite database path (default: `file:./dev.db`) |
| `NEXTAUTH_SECRET` | Random secret for JWT signing (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (default: `http://localhost:3000`) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID ([Google Cloud Console](https://console.cloud.google.com/apis/credentials)) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GITHUB_CLIENT_ID` | GitHub OAuth app client ID ([GitHub Developer Settings](https://github.com/settings/developers)) |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret |

### Database Setup

```bash
npx prisma db push
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Authentication

The app supports three authentication methods:

1. **Google OAuth** - Sign in with Google account
2. **GitHub OAuth** - Sign in with GitHub account
3. **Email/Password** - Traditional email and password registration

### Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Sign in page |
| `/signup` | Create account page |
| `/dashboard` | Protected dashboard (requires authentication) |

### OAuth Setup

#### Google

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create an OAuth 2.0 Client ID
3. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI
4. Copy the client ID and secret to `.env`

#### GitHub

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set the callback URL to `http://localhost:3000/api/auth/callback/github`
4. Copy the client ID and secret to `.env`
