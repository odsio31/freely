import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import "../styles/login_register.css";

function normalizePlatformRole(role) {
  const r = String(role || "").toLowerCase();
  if (r === "freelancer") return "freelancer";
  if (r === "admin") return "admin";
  return "client";
}

function getRoleFromSearchParams(searchParams) {
  return normalizePlatformRole(searchParams.get("role"));
}

export default function LoginRegister() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roleFromUrl = getRoleFromSearchParams(searchParams);

  const [isActive, setIsActive] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const goToDashboard = (role) => {
    const normalizedRole = normalizePlatformRole(role);
    if (normalizedRole === "freelancer") {
      navigate("/dashboard-freelancer", { replace: true });
      return;
    }
    if (normalizedRole === "admin") {
      navigate("/dashboard-admin", { replace: true });
      return;
    }
    navigate("/dashboard-client", { replace: true });
  };

  const routeAfterSession = async (user) => {
    const normalizedRole = normalizePlatformRole(user?.role);
    if (normalizedRole === "admin") {
      goToDashboard(normalizedRole);
      return;
    }
    try {
      const sub = await api.subscriptions.my();
      if (sub && sub.is_valid) {
        goToDashboard(normalizedRole);
      } else {
        navigate("/subscription", { replace: true });
      }
    } catch {
      navigate("/subscription", { replace: true });
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (!loginEmail.trim() || !loginPassword) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      // Django login accepts username — we use the email prefix as username
      // OR the user can type their username directly in the email field
      const username = loginEmail.includes("@")
        ? loginEmail.split("@")[0]
        : loginEmail;

      const { user } = await api.auth.login(username, loginPassword);
      await routeAfterSession(user);
    } catch (err) {
      setError(err.message || "Unable to sign in. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (event) => {
    event.preventDefault();
    setError("");

    if (!signUpName.trim() || !signUpEmail.trim() || !signUpPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!agreeTerms) {
      setError("Please agree to the Terms and Conditions.");
      return;
    }

    setLoading(true);
    try {
      const nameParts = signUpName.trim().split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";
      const username = signUpEmail.split("@")[0];

      const { user } = await api.auth.register({
        username,
        email: signUpEmail,
        first_name: firstName,
        last_name: lastName,
        password: signUpPassword,
        password2: signUpPassword,
        role: roleFromUrl || "client",
      });

      await routeAfterSession(user);
    } catch (err) {
      setError(err.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-register-page">
      <div className="auth-page-header">
        <p className="auth-kicker">Secure Access</p>
        <h1>Welcome to Freely</h1>
        <p className="auth-subtitle">Log in to continue your workspace or create an account in less than a minute.</p>
      </div>

      <div className={`container ${isActive ? "right-panel-active" : ""}`} id="container">
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignUp}>
            <h1>Create Account</h1>
            <span className="auth-form-caption">Use your email to create a professional account</span>
            {error && isActive && <p className="auth-form-error">{error}</p>}
            <input
              type="text"
              placeholder="Full name"
              value={signUpName}
              onChange={(e) => setSignUpName(e.target.value)}
              autoComplete="name"
              disabled={loading}
            />
            <input
              type="email"
              placeholder="Email"
              value={signUpEmail}
              onChange={(e) => setSignUpEmail(e.target.value)}
              autoComplete="email"
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Password"
              value={signUpPassword}
              onChange={(e) => setSignUpPassword(e.target.value)}
              autoComplete="new-password"
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </button>

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="agree"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <label htmlFor="agree">
                I agree to the{" "}
                <Link to="/terms" target="_blank" rel="noreferrer">
                  Terms and Conditions
                </Link>
              </label>
            </div>
          </form>
        </div>

        <div className="form-container sign-in-container">
          <form onSubmit={handleLogin}>
            <h1>Log In</h1>
            <span className="auth-form-caption">Access your dashboard and active projects</span>
            {error && !isActive && <p className="auth-form-error">{error}</p>}
            <input
              type="text"
              placeholder="Email or username"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              autoComplete="username"
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              autoComplete="current-password"
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Log In"}
            </button>
          </form>
        </div>

        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <p className="overlay-tag">Already Registered</p>
              <h2>Welcome Back!</h2>
              <p>
                Log in with your account credentials to continue managing your projects and messages.
              </p>
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  setError("");
                  setIsActive(false);
                }}
              >
                Log In
              </button>
            </div>

            <div className="overlay-panel overlay-right">
              <p className="overlay-tag">New to Freely</p>
              <h2>Hello, Friend!</h2>
              <p>
                Create your account and start collaborating with top freelancers and clients.
              </p>
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  setError("");
                  setIsActive(true);
                }}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}