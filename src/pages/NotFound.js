import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="public-page" style={{ justifyContent: "center", textAlign: "center" }}>
      <h1>Let's pause here.</h1>
      <p className="muted">We couldn't find that page.</p>
      <Link to="/" className="btn btn-primary">Go to the start</Link>
    </div>
  );
}
