// Buddy, the friendly learning character (SVG so it stays sharp at any size).
// A soft round friend wearing a little graduation cap.
export default function BuddyCharacter({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {/* Shadow */}
      <ellipse cx="50" cy="93" rx="26" ry="4" fill="#7546B8" opacity="0.12" />
      {/* Body */}
      <circle cx="50" cy="56" r="34" fill="#B99BEA" />
      <circle cx="50" cy="56" r="34" fill="url(#buddy-shine)" />
      <defs>
        <radialGradient id="buddy-shine" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Cheeks */}
      <circle cx="31" cy="64" r="5" fill="#F6A6B2" opacity="0.7" />
      <circle cx="69" cy="64" r="5" fill="#F6A6B2" opacity="0.7" />
      {/* Eyes */}
      <ellipse cx="39" cy="54" rx="4.2" ry="5.4" fill="#2F2747" />
      <ellipse cx="61" cy="54" rx="4.2" ry="5.4" fill="#2F2747" />
      <circle cx="40.4" cy="52" r="1.5" fill="#fff" />
      <circle cx="62.4" cy="52" r="1.5" fill="#fff" />
      {/* Smile */}
      <path d="M41 66 Q50 74 59 66" stroke="#2F2747" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Graduation cap */}
      <path d="M50 12 L80 23 L50 34 L20 23 Z" fill="#4B2D73" />
      <path d="M33 28 V35 Q50 42 67 35 V28 L50 34 Z" fill="#5E3A8E" />
      <path d="M80 23 V36" stroke="#E3B45A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="80" cy="38" r="3" fill="#E3B45A" />
    </svg>
  );
}
