// One place that lists every page in the app.
// The bottom bar (phones) and side bar (laptops) both read from here,
// so adding a page later only means adding one line.
import {
  Sun,
  Heart,
  House,
  GraduationCap,
  Menu,
  CalendarDays,
  ListChecks,
  Users,
  Target,
  Bell,
  Settings,
  ShieldCheck,
  UserRound,
  BookOpen,
} from "lucide-react";

// The five tabs on the phone's bottom bar
export const primaryNav = [
  { to: "/app", label: "Today", icon: Sun, end: true },
  { to: "/app/her", label: "Her", icon: Heart },
  { to: "/app/home", label: "Home", icon: House },
  { to: "/app/buddy", label: "Buddy", icon: GraduationCap },
  { to: "/app/more", label: "More", icon: Menu },
];

// Every other page, grouped for the side bar and the "More" page
export const sections = [
  {
    title: "Plan",
    items: [
      { to: "/app/calendar", label: "Calendar", icon: CalendarDays },
      { to: "/app/tasks", label: "Household tasks", icon: ListChecks },
      { to: "/app/goals", label: "Personal goals", icon: Target },
    ],
  },
  {
    title: "Family",
    items: [
      { to: "/app/members", label: "Household members", icon: Users },
      { to: "/app/buddy/activities", label: "Learning activities", icon: BookOpen },
    ],
  },
  {
    title: "You",
    items: [
      { to: "/app/notifications", label: "Notifications", icon: Bell },
      { to: "/app/profile", label: "Profile", icon: UserRound },
      { to: "/app/settings", label: "Settings", icon: Settings },
      { to: "/app/privacy", label: "Privacy & security", icon: ShieldCheck },
    ],
  },
];

// Icon size and stroke used everywhere, so icons look consistent
export const ICON = { size: 20, strokeWidth: 1.85 };
