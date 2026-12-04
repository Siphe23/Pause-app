import { createContext, useContext, useEffect, useState } from "react";

// Holds the user's onboarding answers so every page can read them.
// For now the answers are kept on this device only.
// In Phase 4 they are saved to the user's Firestore profile instead.

const STORAGE_KEY = "pause-profile-draft";

export const defaultProfile = {
  fullName: "",
  role: "", // "caregiver", "member" or "individual" (see src/config/roles.js)
  experiences: [], // "her", "home", "buddy"
  language: "English",
  interaction: "text", // "voice" or "text"
  goals: [],
  customGoal: "",
  dayStart: "07:00",
  dayEnd: "21:00",
  busyTimes: [],
  reminders: { morning: true, midday: false, evening: true },
  responsibilities: [],
  householdChoice: "", // "create", "join" or "later"
  household: { name: "", type: "", inviteCode: "" },
  children: [],
  onboardingComplete: false,
};

function loadDraft() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(loadDraft);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* storage not available — the app still works for this visit */
    }
  }, [profile]);

  // Merge new answers into the profile, e.g. updateProfile({ language: "isiZulu" })
  const updateProfile = (changes) => setProfile((current) => ({ ...current, ...changes }));
  const resetProfile = () => setProfile(defaultProfile);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

// Use this inside any page: const { profile, updateProfile } = useProfile();
export function useProfile() {
  const value = useContext(ProfileContext);
  if (!value) throw new Error("useProfile must be used inside <ProfileProvider>");
  return value;
}
