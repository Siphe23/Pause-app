import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "../components/ui/Logo";

// Draft Terms and Privacy Notice. Have these reviewed before real users sign up.
export default function Legal({ type }) {
  const navigate = useNavigate();
  const isPrivacy = type === "privacy";

  return (
    <div className="public-page">
      <button className="btn btn-ghost back-link" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Back</button>
      <Logo size={36} />
      <h1>{isPrivacy ? "Privacy Notice" : "Terms of Use"}</h1>
      <div className="alert alert-info">Draft for the hackathon prototype — not yet legally reviewed.</div>
      {isPrivacy ? (
        <>
          <p>PAUSE collects only what it needs: your name, email, household information you choose to add, and your preferences.</p>
          <p>Voice is only captured while you tap the microphone. Recordings are converted to text and not stored.</p>
          <p>Children's profiles are created and controlled by a caregiver. Children are not asked for personal details.</p>
          <p>You can ask to see, correct or delete your information at any time, in line with POPIA principles.</p>
        </>
      ) : (
        <>
          <p>PAUSE is a prototype support tool. AI suggestions are not professional, medical or legal advice.</p>
          <p>Household administrators are responsible for who they invite and for creating children's profiles.</p>
          <p>Please use PAUSE respectfully and don't share other people's information without their permission.</p>
        </>
      )}
      <Link to="/signup" className="btn btn-secondary">Back to sign up</Link>
    </div>
  );
}
