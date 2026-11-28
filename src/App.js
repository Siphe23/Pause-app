import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import { ProfileProvider } from "./context/ProfileContext";
import Onboarding from "./pages/onboarding/Onboarding";
import ProtectedRoute from "./components/layout/ProtectedRoute";

import Welcome from "./pages/Welcome";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";
import Legal from "./pages/Legal";
import Dashboard from "./pages/Dashboard";
import Her from "./pages/Her";
import HomePage from "./pages/HomePage";
import Calendar from "./pages/Calendar";
import Tasks from "./pages/Tasks";
import Members from "./pages/Members";
import Goals from "./pages/Goals";
import Buddy from "./pages/Buddy";
import BuddyActivities from "./pages/BuddyActivities";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Privacy from "./pages/Privacy";
import Profile from "./pages/Profile";
import More from "./pages/More";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <Routes>
          {/* Public pages (no sign-in needed) */}
          <Route path="/" element={<Welcome />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/privacy-notice" element={<Legal type="privacy" />} />

          {/* Onboarding and app pages require a Firebase-authenticated adult account. */}
          <Route element={<ProtectedRoute />}>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/app" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="her" element={<Her />} />
            <Route path="home" element={<HomePage />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="members" element={<Members />} />
            <Route path="goals" element={<Goals />} />
            <Route path="buddy" element={<Buddy />} />
            <Route path="buddy/activities" element={<BuddyActivities />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="profile" element={<Profile />} />
            <Route path="more" element={<More />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ProfileProvider>
  );
}
