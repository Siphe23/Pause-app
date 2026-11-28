import { HeartHandshake, Users, UserRound, CalendarHeart, House, GraduationCap, Heart, ListChecks, KeyRound, Target, Moon } from "lucide-react";

// Who is using PAUSE. The role is chosen at sign-up and shapes:
// - which experiences are switched on at first (they can be changed later)
// - the default household choice in onboarding
// - whether the person can set up child (BUDDY) profiles
//
// Children are NOT a sign-up role. They never get an email or password.
// A caregiver opens PAUSE BUDDY for them from the caregiver's own account.

export const ROLES = [
  {
    id: "caregiver",
    title: "Caregiver or parent",
    short: "Caregiver",
    who: "Mothers, fathers, grandparents, guardians",
    text: "You look after children or family members and want the load shared fairly.",
    icon: HeartHandshake,
    experiences: ["her", "home", "buddy"],
    householdDefault: "create",
    canAddChildren: true,
    asideTitle: "Make room for your own life.",
    asideText: "Share the load at home, protect time for your goals and give your children a safe learning friend.",
    points: [
      { icon: Heart, text: "PAUSE HER protects time for study, work and rest" },
      { icon: House, text: "PAUSE HOME shares tasks and care handovers fairly" },
      { icon: GraduationCap, text: "PAUSE BUDDY gives children safe learning you control" },
    ],
  },
  {
    id: "member",
    title: "Household member",
    short: "Member",
    who: "Partners, adult children, siblings, relatives (18+)",
    text: "You live with or help a family and want to pick up your share of tasks.",
    icon: Users,
    experiences: ["home"],
    householdDefault: "join",
    canAddChildren: false,
    asideTitle: "Be part of the team at home.",
    asideText: "See what needs doing, take on tasks and help the people you live with get time back.",
    points: [
      { icon: KeyRound, text: "Join your household with an invitation code" },
      { icon: ListChecks, text: "See your tasks, swap them and mark them done" },
      { icon: CalendarHeart, text: "Cover care handovers when plans change" },
    ],
  },
  {
    id: "individual",
    title: "Just me",
    short: "Personal",
    who: "Students, working women, anyone who needs a pause",
    text: "You want support with your own goals, your day and your rest.",
    icon: UserRound,
    experiences: ["her"],
    householdDefault: "later",
    canAddChildren: false,
    asideTitle: "Your goals deserve time too.",
    asideText: "Plan your day, set goals that fit real life and get gentle check-ins without guilt.",
    points: [
      { icon: Target, text: "Set learning, work and personal goals" },
      { icon: CalendarHeart, text: "Plan around the hours you actually have" },
      { icon: Moon, text: "Build in rest, not just more tasks" },
    ],
  },
];

export function getRole(id) {
  return ROLES.find((role) => role.id === id) || null;
}
