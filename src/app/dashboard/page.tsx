import { auth, signOut } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email?.charAt(0).toUpperCase() || "U";

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="dashboard-nav-left">
          <Link href="/" className="dashboard-nav-logo">
            <div className="auth-logo-mark">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <path
                  d="M8 14L12 10L16 14L12 18Z"
                  fill="white"
                  opacity="0.9"
                />
                <path
                  d="M14 10L18 14L14 18"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
            <span className="auth-logo-label">
              RECRUIT <span className="auth-logo-ai">AI</span>
            </span>
          </Link>
        </div>

        <div className="dashboard-nav-right">
          <div className="dashboard-user">
            <div className="dashboard-avatar">
              {user.image ? (
                <img src={user.image} alt={user.name || "User"} />
              ) : (
                initials
              )}
            </div>
            <div className="dashboard-user-info">
              <span className="dashboard-user-name">
                {user.name || "User"}
              </span>
              <span className="dashboard-user-email">{user.email}</span>
            </div>
          </div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button type="submit" className="signout-btn">
              Sign Out
            </button>
          </form>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-welcome">
          <h1>Welcome, {user.name?.split(" ")[0] || "there"}!</h1>
          <p>
            Your AI-powered hiring dashboard is ready. Here&apos;s what you can
            do.
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h3>Upload Resumes</h3>
            <p>
              Drag and drop up to 500 resumes at once. Our AI parses and
              analyzes them in under a minute.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0" />
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
              </svg>
            </div>
            <h3>Smart Screening</h3>
            <p>
              AI-powered fact-checking separates genuine candidates from those
              with exaggerated claims.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3>AI Interviews</h3>
            <p>
              Automated technical interviews with adaptive questioning. The AI
              dives deeper on vague answers.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <h3>Candidate Leaderboard</h3>
            <p>
              Instant rankings based on resume quality and interview performance.
              Just click and hire the top performers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
