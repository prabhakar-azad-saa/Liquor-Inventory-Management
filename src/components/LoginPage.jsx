import React, { useEffect, useRef, useState } from "react";
import "../styles/login.css";

export default function LoginPage({ onLogin }) {
  const pageRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("excise-officer");
  const [captchaCode, setCaptchaCode] = useState("XP7Q9L");
  const [captchaInput, setCaptchaInput] = useState("");

  const roles = [
    {
      id: "excise-officer",
      label: "Excise Officer",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M12 3 5 6v5c0 5 3.6 8.7 7 10 3.4-1.3 7-5 7-10V6l-7-3Z" /></svg>,
    },
    {
      id: "manufacturer",
      label: "Manufacturer",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M3 21h18M5 21V9l5 3V8l5 4V6h4v15M8 16h2M13 16h2M18 16h1" /></svg>,
    },
    {
      id: "warehouse",
      label: "Warehouse",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M6 4h12v16H6zM6 8h12M9 12h6" /></svg>,
    },
    {
      id: "retail-vendor",
      label: "Retail Vendor",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M4 10h16l-1-5H5l-1 5ZM5 10v10h14V10M8 20v-6h4v6M4 10c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0" /></svg>,
    },
    {
      id: "hotel-bar",
      label: "Hotel/Bar",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M4 21V5h7v16M13 21V9h7v12M7 9h1M7 13h1M7 17h1M16 13h1M16 17h1M3 21h18" /></svg>,
    },
    {
      id: "system-admin",
      label: "System Admin",
      icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.1h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1v4H21a1.7 1.7 0 0 0-1.6 1Z" /></svg>,
    },
  ];

  useEffect(() => {
    const fitPageToViewport = () => {
      if (!pageRef.current) return;
      const scale = Math.min(window.innerWidth / 1536, window.innerHeight / 1024);
      pageRef.current.style.setProperty("--page-scale", scale);
    };

    fitPageToViewport();
    window.addEventListener("resize", fitPageToViewport);
    return () => window.removeEventListener("resize", fitPageToViewport);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin();
  };

  const refreshCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let nextCode = "";
    for (let i = 0; i < 6; i += 1) {
      nextCode += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptchaCode(nextCode);
    setCaptchaInput("");
  };

  return (
    <main className="login-page" ref={pageRef}>
      <section className="brand-panel" aria-labelledby="department-title">
        <header className="brand-heading">
          <img className="national-emblem" src="/assets/national-emblem.png" alt="National Emblem of India" />
          <div>
            <h1 className="department-name" id="department-title">State Excise Department</h1>
            <p className="department-subtitle">Liquor Inventory Management System</p>
            <div className="heading-rule" aria-hidden="true" />
          </div>
        </header>

        <div className="intro">
          <h2>Efficient Control. Transparent Operations.<br />Stronger Compliance.</h2>
          <p>A unified digital platform for managing liquor inventory, licenses, stock movement, and excise operations across the state.</p>
        </div>

        <img className="heritage-art" src="/assets/login-image.png" alt="" aria-hidden="true" />

        <div className="values" aria-label="Platform values">
          <div className="value">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></svg>
            <strong>Secure</strong>
            <small>Role-based access<br />with advanced security</small>
          </div>
          <div className="value">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M9 5h6" /><path d="M9 3h6v4H9z" /><path d="M6 5H5a2 2 0 0 0-2 2v14h18V7a2 2 0 0 0-2-2h-1" /><path d="m8 13 3 3 5-6" /></svg>
            <strong>Transparent</strong>
            <small>Real-time tracking and<br />audit-ready system</small>
          </div>
          <div className="value">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M4 21v-7h4v7M10 21V9h4v12M16 21V5h4v16M3 21h18" /><path d="m5 10 5-5 3 2 5-5" /><path d="M15 2h3v3" /></svg>
            <strong>Accountable</strong>
            <small>Strengthening compliance<br />and governance</small>
          </div>
          <div className="value">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            <strong>Citizen First</strong>
            <small>Better control for public<br />welfare</small>
          </div>
        </div>
      </section>

      <section className="login-side" aria-label="Account login">
        <form className="login-card" onSubmit={handleSubmit}>
          <img className="seal" src="/assets/india-2logo.png" alt="State Excise Department seal" />
          <h1>Welcome Back!</h1>
          <p className="login-lead">Login to your account to continue</p>

          <div className="role-selector" aria-label="Select role">
            {roles.map((role) => (
              <button
                key={role.id}
                className={`role-card ${selectedRole === role.id ? "active" : ""}`}
                type="button"
                onClick={() => setSelectedRole(role.id)}
              >
                {role.icon}
                <span>{role.label}</span>
              </button>
            ))}
          </div>

          {/* <div className="credentials-title">Credentials</div> */}

          <div className="field">
            <label htmlFor="username">Username / Email ID</label>
            <div className="control">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z" /></svg>
              <input id="username" name="username" type="text" placeholder="Enter Username / Email ID" autoComplete="username" />
            </div>
          </div>

          <div className="field password-field">
            <label htmlFor="password">Password</label>
            <div className="control">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2" /></svg>
              <input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="Enter Password" autoComplete="current-password" />
              <button
                className="icon-button"
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((value) => !value)}
              >
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></svg>
              </button>
            </div>
          </div>

          <a className="forgot" href="#">Forgot Password?</a>

          <div className="field captcha-field">
            <label htmlFor="captcha">Enter Captcha</label>
            <div className="captcha-row">
              <div className="captcha-code" aria-label={`Captcha code ${captchaCode}`}>
                <span>{captchaCode}</span>
              </div>
              <button className="captcha-refresh" type="button" onClick={refreshCaptcha} aria-label="Refresh captcha">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M21 12a9 9 0 0 1-15.3 6.4M3 12A9 9 0 0 1 18.3 5.6" /><path d="M21 4v6h-6M3 20v-6h6" /></svg>
              </button>
              <div className="control captcha-input">
                <input
                  id="captcha"
                  name="captcha"
                  type="text"
                  value={captchaInput}
                  onChange={(event) => setCaptchaInput(event.target.value.toUpperCase())}
                  placeholder="Captcha"
                  maxLength={6}
                  autoComplete="off"
                />
              </div>
            </div>
          </div>

          <button className="login-button" type="submit">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></svg>
            Login
          </button>

          <div className="separator">OR</div>

          <button className="sso-button" type="button" onClick={onLogin}>
            <img src="/assets/india-logo.png" alt="" />
            <span>Login with SSO<small>State Single Sign-On</small></span>
          </button>
        </form>
      </section>
    </main>
  );
}
