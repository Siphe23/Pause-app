import { Link } from "react-router-dom";
import {
  ArrowRight, Heart, House, GraduationCap, Mic, Smile, Target, ListChecks,
  MicOff, ShieldCheck, Lock, Languages, CheckCircle2, CalendarHeart,
} from "lucide-react";
import Logo, { LogoMark } from "../components/ui/Logo";
import { ROLES } from "../config/roles";

// The landing page. It is the first thing people see, so it:
// 1. explains PAUSE in one screen (the purple hero fills the screen)
// 2. lets each kind of person start from their own role
// 3. is honest about privacy and children

const roleTags = {
  caregiver: ["HER", "HOME", "BUDDY"],
  member: ["HOME"],
  individual: ["HER"],
};

const parts = [
  {
    icon: Heart,
    title: "PAUSE HER",
    text: "A supportive voice and text companion for the main caregiver.",
    list: ["Goals for study, work and wellbeing", "Protected time and rest", "Gentle check-ins, no guilt"],
  },
  {
    icon: House,
    title: "PAUSE HOME",
    text: "Where the household plans and shares the work together.",
    list: ["Shared tasks and calendars", "Care handovers when plans change", "Fairer sharing of the load"],
  },
  {
    icon: GraduationCap,
    title: "PAUSE BUDDY",
    text: "A safe learning friend for children aged 5–12, set up by a caregiver.",
    list: ["Reading, maths, science and stories", "English, isiXhosa and isiZulu", "An “I need an adult” button"],
  },
];

const promises = [
  { icon: MicOff, title: "No background listening", text: "PAUSE only listens when you press the microphone." },
  { icon: ShieldCheck, title: "Caregivers stay in control", text: "Children's profiles are created and managed by a caregiver." },
  { icon: Lock, title: "Only what's needed", text: "We ask for the minimum information to make PAUSE work." },
  { icon: Languages, title: "Your languages", text: "Designed for English, isiXhosa and isiZulu." },
];

export default function Welcome() {
  return (
    <div className="landing">
      {/* ---------- Hero: fills the first screen ---------- */}
      <header className="landing-hero">
        <div className="landing-wrap landing-nav">
          <Logo light size={34} to="/" />
          <nav className="landing-nav-links" aria-label="Account">
            <Link to="/signin" className="btn btn-on-dark">Sign in</Link>
            <Link to="/signup" className="btn btn-cream hide-phone">Get started</Link>
          </nav>
        </div>

        <div className="landing-wrap landing-hero-grid">
          <div>
            <p className="landing-tagline">Your responsibilities matter. But so do you.</p>
            <h1>Make room for <em>your</em> life.</h1>
            <p className="landing-lead">
              PAUSE helps your household share the load, protects time for your own
              goals and rest, and gives children a safe place to learn.
            </p>
            <div className="landing-cta">
              <Link to="/signup" className="btn btn-cream">Get started <ArrowRight size={18} /></Link>
              <a href="#who" className="btn btn-outline-light">Who is PAUSE for?</a>
            </div>
            <p className="landing-note"><Heart size={14} /> For mothers, fathers, grandparents, siblings, students and anyone who cares for others.</p>
          </div>

          {/* A drawing of the app, not real data */}
          <div className="hero-visual" aria-hidden="true">
            <div>
              <div className="hero-phone">
                <LogoMark size={26} title="" />
                <p className="mini-greet">Good evening.</p>
                <p className="mini-sub">Your responsibilities matter. But so do you.</p>
                <div className="mini-talk"><span><Mic size={18} /></span> Talk to PAUSE</div>
                <div className="mini-tiles">
                  <div className="mini-tile"><Target size={16} /><strong>Study time</strong>Your goal</div>
                  <div className="mini-tile"><ListChecks size={16} /><strong>Shared tasks</strong>Household</div>
                  <div className="mini-tile"><CalendarHeart size={16} /><strong>Handover</strong>Care plan</div>
                  <div className="mini-tile buddy"><Smile size={16} /><strong>BUDDY</strong>Learning</div>
                </div>
              </div>
              <p className="hero-caption">Illustration of the PAUSE app</p>
            </div>
            <div className="hero-badge one"><CheckCircle2 size={16} /> Task shared fairly</div>
            <div className="hero-badge two"><Heart size={16} /> Time protected for you</div>
          </div>
        </div>
      </header>

      {/* ---------- Who is PAUSE for? ---------- */}
      <section className="landing-section" id="who">
        <div className="landing-wrap">
          <div className="section-head">
            <span className="eyebrow">Choose how you'll use PAUSE</span>
            <h2>Who is PAUSE for?</h2>
            <p>Start from your role. PAUSE switches on the parts that fit you, and you can change them any time.</p>
          </div>

          <div className="who-grid">
            {ROLES.map(({ id, title, who, text, icon: Icon }) => (
              <Link key={id} to={`/signup?role=${id}`} className="who-card">
                <span className="role-icon"><Icon size={26} /></span>
                <h3>{title}</h3>
                <span className="role-who">{who}</span>
                <p>{text}</p>
                <div className="who-tags">
                  {roleTags[id].map((tag) => <span key={tag} className="chip">PAUSE {tag}</span>)}
                </div>
                <span className="who-link">Sign up as {title.toLowerCase()} <ArrowRight size={16} /></span>
              </Link>
            ))}

            <Link to="/signin?tab=child" className="who-card child">
              <span className="role-icon"><Smile size={26} /></span>
              <h3>Children (5–12)</h3>
              <span className="role-who">Through a caregiver's account</span>
              <p>Children don't need an email or password. A caregiver sets up their BUDDY profile and opens it for them.</p>
              <div className="who-tags"><span className="chip">PAUSE BUDDY</span></div>
              <span className="who-link">How children sign in <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Three parts ---------- */}
      <section className="landing-section alt">
        <div className="landing-wrap">
          <div className="section-head">
            <span className="eyebrow">One connected support system</span>
            <h2>Three parts, one household.</h2>
            <p>PAUSE is not about doing more. It's about sharing the work so there's room for what matters.</p>
          </div>
          <div className="parts-grid">
            {parts.map(({ icon: Icon, title, text, list }) => (
              <article key={title} className="part-card">
                <span className="tile-icon"><Icon size={26} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How we design it ---------- */}
      <section className="landing-section">
        <div className="landing-wrap">
          <div className="section-head">
            <span className="eyebrow">Built with care</span>
            <h2>How we design PAUSE.</h2>
            <p>PAUSE is a prototype in development. These are the rules we build it by.</p>
          </div>
          <div className="promise-grid">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="promise">
                <span className="tile-icon"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="landing-cta-band">
        <div className="landing-wrap">
          <LogoMark size={56} light title="" />
          <h2>Ready to share the load?</h2>
          <p>Create your account in a minute. The rest of the setup is optional.</p>
          <div className="landing-cta">
            <Link to="/signup" className="btn btn-cream">Create my account <ArrowRight size={18} /></Link>
            <Link to="/signin" className="btn btn-outline-light">I already have an account</Link>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-wrap">
          <Logo size={26} />
          <nav aria-label="Footer">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy-notice">Privacy Notice</Link>
            {/* Development only: look around before sign-in exists. Removed in Phase 4. */}
            <Link to="/app">Preview the app (development only)</Link>
          </nav>
          <span className="small muted">Made by Team RoseRush</span>
        </div>
      </footer>
    </div>
  );
}
