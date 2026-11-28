import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { UserRound, Smile, Heart, House, GraduationCap } from "lucide-react";
import AuthLayout from "../components/layout/AuthLayout";
import PasswordInput from "../components/ui/PasswordInput";
import BuddyCharacter from "../components/ui/BuddyCharacter";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

// Two tabs:
//  Adult - email and password (caregivers, household members, "just me")
//  Child - explains how children get to BUDDY. Children never have passwords:
//          a caregiver signs in and opens BUDDY for them.
// /signin?tab=child opens the Child tab.

const adultAside = {
  eyebrow: "Welcome back",
  title: "Good to see you again.",
  text: "Pick up where you left off: your goals, your household and your family's learning.",
  points: [
    { icon: Heart, text: "Your goals and protected time in PAUSE HER" },
    { icon: House, text: "Your household's tasks in PAUSE HOME" },
    { icon: GraduationCap, text: "Your children's BUDDY profiles" },
  ],
};

const childAside = {
  eyebrow: "For children",
  title: "Learning time with BUDDY.",
  text: "Children aged 5–12 use BUDDY through a caregiver's account, with the caregiver's permission.",
};

export default function SignIn() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get("tab") === "child" ? "child" : "adult");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setNotice("");
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/app", { replace: true });
    } catch (error) {
      const messages = {
        "auth/invalid-credential": "Email or password is incorrect.",
        "auth/user-not-found": "No account was found for this email.",
        "auth/wrong-password": "Email or password is incorrect.",
        "auth/too-many-requests": "Too many attempts. Please wait and try again.",
      };
      setError(messages[error.code] || "We couldn't sign you in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout aside={tab === "adult" ? adultAside : childAside} back={{ to: "/", label: "Back" }}>
      <h1>Sign in</h1>
      <p className="auth-sub">Who is signing in?</p>

      <div className="tabs" role="tablist" aria-label="Who is signing in">
        <button type="button" role="tab" id="tab-adult" aria-controls="panel-adult" aria-selected={tab === "adult"} onClick={() => setTab("adult")}>
          <UserRound size={18} /> Adult
        </button>
        <button type="button" role="tab" id="tab-child" aria-controls="panel-child" aria-selected={tab === "child"} onClick={() => setTab("child")}>
          <Smile size={18} /> Child
        </button>
      </div>

      {tab === "adult" ? (
        <div role="tabpanel" id="panel-adult" aria-labelledby="tab-adult">
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {notice && <div className="alert alert-info" role="status">{notice}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" inputMode="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <PasswordInput id="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <p className="small" style={{ textAlign: "right", marginTop: -6 }}>
              <Link to="/forgot-password">Forgot password?</Link>
            </p>
            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
          </form>

          <p className="auth-switch">New to PAUSE? <Link to="/signup">Create an account</Link></p>
        </div>
      ) : (
        <div role="tabpanel" id="panel-child" aria-labelledby="tab-child" className="child-signin">
          <BuddyCharacter size={96} />
          <h2>Hi there! Ready to learn?</h2>
          <p>Ask a grown-up to open BUDDY for you. You don't need a password.</p>
          <ol className="child-steps">
            <li><b>1</b> A grown-up signs in to their PAUSE account</li>
            <li><b>2</b> They open PAUSE BUDDY</li>
            <li><b>3</b> They choose your profile and you start learning</li>
          </ol>
          <button type="button" className="btn btn-primary btn-block" onClick={() => setTab("adult")}>
            I'm the grown-up: sign in
          </button>
          <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>
            No child profile yet? A caregiver can add one during setup or in PAUSE BUDDY.
          </p>
        </div>
      )}
    </AuthLayout>
  );
}
