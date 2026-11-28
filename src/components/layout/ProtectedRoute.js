import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useProfile } from "../../context/ProfileContext";

export default function ProtectedRoute() {
  const { user, authLoading, profileLoading } = useProfile();
  const location = useLocation();
  if (authLoading || (user && profileLoading)) {
    return <div className="auth-loading" role="status">Loading your PAUSE account…</div>;
  }
  return user ? <Outlet /> : <Navigate to="/signin" replace state={{ from: location }} />;
}
