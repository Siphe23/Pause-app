import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Info } from "lucide-react";
import AuthLayout from "../components/layout/AuthLayout";
import PasswordInput from "../components/ui/PasswordInput";
import { useProfile } from "../context/ProfileContext";
import { ROLES, getRole } from "../config/roles";
import { createUserWithEmailAndPassword, updateProfile as updateAuthProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

// Sign-up has two steps:
//   1. "Who are you?"  -> choose a role (caregiver, household member, just me)
//   2. Your details    -> name, email, password, consent
// Opening /signup?role=caregiver skips straight to step 2 with that role chosen.

function validate(form) {
  const errors = {};
  if (form.fullName.trim().length < 2) errors.fullName = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Please enter a valid email address.";
  if (form.password.length < 8) errors.password = "Use at least 8 characters.";
  else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
    errors.password = "Include at least one letter and one number.";
  if (form.confirm !== form.password) errors.confirm = "Passwords don't match.";
  if (!form.adult) errors.adult = "PAUSE accounts are for adults aged 18 and over.";
  if (!form.consent) errors.consent = "Please accept the terms and privacy notice to continue.";
  return errors;
}

const defaultAside = {
  eyebrow: "Create your account",
  title: "Make room for your life.",
  text: "Tell us who you are and PAUSE will switch on the parts that fit you. You can change them any time.",
};

export default function SignUp() {
  const [params] = useSearchParams();
  const preselected = getRole(params.get("role"));
  const [roleId, setRoleId] = useState(preselected ? preselected.id : "");
  const [step, setStep] = useState(preselected ? 2 : 1);
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirm: "", adult: false, consent: false });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { updateProfile } = useProfile();

  const role = getRole(roleId);
  const aside = role
    ? { eyebrow: `Signing up as ${role.short.toLowerCase()}`, title: role.asideTitle, text: role.asideText, points: role.points }
    : defaultAside;

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSubmitting(true);
      try {
        const credential = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
        await updateAuthProfile(credential.user, { displayName: form.fullName.trim() });
        const initialProfile = {
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          role: role.id,
          experiences: role.experiences,
          householdChoice: role.householdDefault,
          onboardingComplete: false,
          createdAt: new Date().toISOString(),
        };
        await setDoc(doc(db, "users", credential.user.uid), initialProfile);
        updateProfile(initialProfile);
        navigate("/onboarding");
      } catch (error) {
        const messages = {
          "auth/email-already-in-use": "An account already exists with this email. Please sign in.",
          "auth/weak-password": "Please choose a stronger password.",
          "auth/invalid-email": "Please enter a valid email address.",
          "auth/operation-not-allowed": "Email and password sign-up is not enabled in Firebase Authentication.",
        };
        setErrors({ form: messages[error.code] || "We couldn't create your account. Please try again." });
      } finally {
        setSubmitting(false);
      }
    }
  }

  // ---------- Step 1: choose a role ----------
  if (step === 1) {
    return (
      <AuthLayout aside={aside} back={{ to: "/", label: "Back" }}>
        <p className="small muted" style={{ margin: "0 0 4px" }}>Step 1 of 2</p>
        <h1>Who are you?</h1>
        <p className="auth-sub">Choose the one that fits you best.</p>

        <div className="role-list" role="radiogroup" aria-label="Your role">
          {ROLES.map(({ id, title, who, text, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={roleId === id}
              className="role-card"
              onClick={() => setRoleId(id)}
            >
              <span className="role-icon"><Icon size={24} /></span>
              <span>
                <strong>{title}</strong>
                <span className="role-who">{who}</span>
                <span className="role-text">{text}</span>
              </span>
              <span className="role-radio" aria-hidden="true">{roleId === id && <Check size={14} />}</span>
            </button>
          ))}
        </div>

        <div className="child-note">
          <Info size={18} />
          <span>
            <strong>Signing up for a child?</strong> Choose <em>Caregiver or parent</em>. Children use
            PAUSE BUDDY through your account and never need their own email or password.
          </span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-block"
          style={{ marginTop: 24 }}
          disabled={!role}
          onClick={() => setStep(2)}
        >
          Continue <ArrowRight size={18} />
        </button>

        <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
      </AuthLayout>
    );
  }

  // ---------- Step 2: account details ----------
  const RoleIcon = role.icon;
  return (
    <AuthLayout aside={aside} back={{ to: "/", label: "Back" }}>
      <p className="small muted" style={{ margin: "0 0 4px" }}>Step 2 of 2</p>
      <h1>Create your account</h1>
      <p className="auth-sub">It takes a minute. The rest of the setup is optional.</p>

      <div className="role-chip-row">
        <span><RoleIcon size={18} /> {role.title}</span>
        <button type="button" className="btn btn-ghost small" onClick={() => setStep(1)}>Change</button>
      </div>

      {errors.form && <div className="alert alert-error" role="alert">{errors.form}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" className="input" value={form.fullName} onChange={update("fullName")} autoComplete="name" />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" inputMode="email" className="input" value={form.email} onChange={update("email")} autoComplete="email" />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <PasswordInput id="password" label="Password" value={form.password} onChange={update("password")} autoComplete="new-password" error={errors.password} />
        <PasswordInput id="confirm" label="Confirm password" value={form.confirm} onChange={update("confirm")} autoComplete="new-password" error={errors.confirm} />

        <label className="checkbox-row">
          <input type="checkbox" checked={form.adult} onChange={update("adult")} />
          <span>I am 18 or older.</span>
        </label>
        {errors.adult && <p className="field-error" style={{ marginTop: -8 }}>{errors.adult}</p>}

        <label className="checkbox-row">
          <input type="checkbox" checked={form.consent} onChange={update("consent")} />
          <span>
            I agree to the <Link to="/terms">Terms</Link> and <Link to="/privacy-notice">Privacy Notice</Link>,
            and understand how PAUSE uses my information.
          </span>
        </label>
        {errors.consent && <p className="field-error" style={{ marginTop: -8 }}>{errors.consent}</p>}

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? "Creating account…" : "Create account"}</button>
      </form>

      <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
    </AuthLayout>
  );
}
