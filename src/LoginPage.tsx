import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import "./LoginPage.css";

function LoginPage() {
  // <type> tells TypeScript what kind of value each state holds
  const arr : string [] = ["Live trends from AVEVA Historian", "Ask in plain language, see the SQL it ran","Pin any answer to your dashboard"]
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [remember, setRemember] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault(); // stop the browser from reloading the page

    if (email.trim() === "" || password === "") {
      setError("Email and password are required.");
      return;
    }

    setError("");
    console.log("Signing in:", email, remember);
    // later: call your backend API here
  }

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>): void {
    setEmail(e.target.value);
  }

  function handlePasswordChange(e: ChangeEvent<HTMLInputElement>): void {
    setPassword(e.target.value);
  }

  function handleRememberChange(e: ChangeEvent<HTMLInputElement>): void {
    console.log(e.target)
    setRemember(e.target.checked);
  }

  return (
    <div className={darkMode ? "login-page dark" : "login-page"}>
      {/* LEFT: branding panel */}
      <section className="brand-panel">
        <div className="brand-logo">
          <div className="logo-box"></div>
          <span className="logo-text">SignaLens</span>
        </div>

        <div className="brand-content">
          <h1>
            See every signal.
            <br />
            Ask anything.
          </h1>
          <p>
            Industrial analytics, live dashboards and an AI assistant that turns
            plain questions into trusted SQL.
          </p>

          <ul>
            {arr.map(x => <li> {x} </li>)}
          </ul>
        </div>
      </section>

      {/* RIGHT: form panel */}
      <section className="form-panel">
        <div className="card">
          <h2>Sign in to SignaLens</h2>
          <p className="subtitle">Use your work account to continue.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="name@company.com"
            />

            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="options-row">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={handleRememberChange}
                />
                Remember me
              </label>
            </div>

            <button type="submit" className="primary-btn">
              Sign in
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <button type="button" className="sso-btn">
            Continue with Microsoft (SSO)
          </button>

          {error && <div className="error-box">{error}</div>}
        </div>

        <div className="footer-row">
          <button
            type="button"
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            ☾ {darkMode ? "Light mode" : "Dark mode"}
          </button>
          <span>Need access? Contact your administrator.</span>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;