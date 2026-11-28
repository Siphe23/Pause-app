import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export const defaultProfile = {
  fullName: "",
  email: "",
  role: "",
  experiences: [],
  language: "English",
  interaction: "text",
  goals: [],
  customGoal: "",
  dayStart: "07:00",
  dayEnd: "21:00",
  busyTimes: [],
  reminders: { morning: true, midday: false, evening: true },
  responsibilities: [],
  householdChoice: "",
  household: { name: "", type: "", inviteCode: "" },
  children: [],
  onboardingComplete: false,
};

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState(defaultProfile);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => onAuthStateChanged(auth, async (firebaseUser) => {
    setUser(firebaseUser);
    setAuthLoading(false);
    if (!firebaseUser) {
      setProfile(defaultProfile);
      setProfileLoading(false);
      return;
    }
    setProfileLoading(true);
    try {
      const snapshot = await getDoc(doc(db, "users", firebaseUser.uid));
      const saved = snapshot.exists() ? snapshot.data() : {};
      setProfile({ ...defaultProfile, ...saved, email: firebaseUser.email || saved.email || "" });
    } catch (error) {
      console.error("Could not load PAUSE profile:", error);
      setProfile({ ...defaultProfile, fullName: firebaseUser.displayName || "", email: firebaseUser.email || "" });
    } finally {
      setProfileLoading(false);
    }
  }), []);

  const updateProfile = (changes) => {
    const next = { ...profile, ...changes };
    setProfile(next);
    if (user) {
      setDoc(doc(db, "users", user.uid), {
        ...next,
        email: user.email || next.email || "",
        updatedAt: new Date().toISOString(),
      }, { merge: true }).catch((error) => console.error("Profile save failed:", error));
    }
  };

  const resetProfile = () => setProfile(defaultProfile);

  return (
    <ProfileContext.Provider value={{ user, authLoading, profileLoading, profile, updateProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const value = useContext(ProfileContext);
  if (!value) throw new Error("useProfile must be used inside <ProfileProvider>");
  return value;
}
