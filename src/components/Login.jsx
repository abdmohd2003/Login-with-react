import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Enter username and password to continue.");
      return;
    }

    if (username.trim() === "admin" && password === "1234") {
      navigate("/dashboard");
      return;
    }

    setError("Invalid credentials. Try username: admin, password: 1234");
  };

  return (
    <div className="appShell">
      <div className="authLayout">
        <section className="promoCard" aria-label="App preview panel">
          <h1 className="promoTitle">Welcome back</h1>
          <p className="promoSubtitle">
            A clean, modern login experience built with React + Vite. Same
            functionality—just a better UI.
          </p>
          <div className="pillRow" aria-label="Tech stack">
            <span className="pill">React</span>
            <span className="pill">Vite</span>
            <span className="pill">React Router</span>
            <span className="pill">Responsive UI</span>
          </div>
          <p className="finePrint">
            Tip: use <b>admin</b> / <b>1234</b> to continue.
          </p>
        </section>

        <section className="authCard" aria-label="Login form">
          <h2 className="cardTitle">Sign in</h2>
          <p className="cardHint">
            Enter your credentials to access the dashboard.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label className="label" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                className="input"
                type="text"
                placeholder="e.g. admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="input"
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <div className="row">
              <button
                type="button"
                className="btn btnGhost"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "Hide password" : "Show password"}
              </button>

              <button type="submit" className="btn btnPrimary">
                Continue
              </button>
            </div>

            {error ? <p className="error">{error}</p> : null}
          </form>
        </section>
      </div>
    </div>
  );
}
