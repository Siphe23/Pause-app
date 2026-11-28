import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ShieldCheck } from "lucide-react";
import AuthLayout from "../components/layout/AuthLayout";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";

const aside = {
  eyebrow: "Account help",
  title: "Let's get you back in.",
  text: "We'll email you a secure link to choose a new password.",
  points: [
    { icon: Mail, text: "Check your inbox and spam folder" },
    { icon: ShieldCheck, text: "PAUSE will never ask for your password by email" },
  ],
};

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("If an account exists for this email, a password reset link has been sent.");
    } catch (error) {
      setError(error.code === "auth/user-not-found"
        ? "No account was found for this email."
        : "We couldn't send the reset email. Please try again.");
    }
  }

  return (
    <AuthLayout aside={aside} back={{ to: "/signin", label: "Back to sign in" }}>
      <h1>Reset your password</h1>
      <p className="auth-sub">Enter the email you signed up with.</p>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {message && <div className="alert alert-info" role="status">{message}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" inputMode="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
        <button type="submit" className="btn btn-primary btn-block">Send reset link</button>
      </form>

      <p className="auth-switch">Remembered it? <Link to="/signin">Sign in</Link></p>
    </AuthLayout>
  );
}
