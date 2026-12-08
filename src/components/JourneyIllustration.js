// Flat illustration used beside the "Four steps" headings: a person at a laptop
// talking to a person in a video window, with a 4-step tracker above and below.
// role="seeker": seeker (blue shirt) at the laptop, guide (green blazer) on video.
// role="guide":  guide at the laptop, seeker on video, plus earnings graphic.

const INK = "#0b1736";

function Person({ x, y, skin = "#b8774d", hair = "#3b2417", top = "#1f5fbf", blazer = false, beard = false, scale = 1, hand = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* torso */}
      <path d="M-62 150 C-62 98 -34 80 0 80 C34 80 62 98 62 150 Z" fill={top} />
      {blazer ? (
        <>
          <path d="M-14 82 L0 128 L14 82 Z" fill="#fff" />
          <path d="M0 128 L0 150" fill="none" />
        </>
      ) : (
        <path d="M-16 82 L0 100 L16 82" fill="none" />
      )}
      {/* neck + head */}
      <path d="M-11 66 L-11 84 Q0 92 11 84 L11 66 Z" fill={skin} />
      <ellipse cx="0" cy="38" rx="31" ry="36" fill={skin} />
      {/* hair */}
      <path d="M-33 34 C-36 -4 -8 -12 8 -8 C28 -6 38 14 32 36 C28 18 16 10 0 12 C-16 12 -28 18 -33 34 Z" fill={hair} />
      {beard ? <path d="M-30 44 C-28 78 28 78 30 44 C20 58 -20 58 -30 44 Z" fill={hair} /> : null}
      {/* face */}
      <circle cx="-11" cy="40" r="2.6" fill={INK} stroke="none" />
      <circle cx="11" cy="40" r="2.6" fill={INK} stroke="none" />
      <path d="M-9 56 Q0 63 9 56" fill="none" strokeWidth="2.6" />
      {hand ? <path d="M18 108 C34 92 40 78 30 70" fill="none" /> : null}
    </g>
  );
}

function Stepper({ x, y, active }) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const on = i + 1 === active;
        return (
          <g key={i} transform={`translate(${x + i * 62} ${y})`}>
            {i < 3 ? <path d="M18 0 H44" stroke={INK} strokeWidth="2" strokeDasharray="4 4" opacity=".6" /> : null}
            <circle r="17" fill={on ? INK : "#e2e6f0"} stroke={on ? INK : "none"} />
            <text textAnchor="middle" y="5.5" fontSize="15" fontWeight="700" fill={on ? "#fff" : INK} fontFamily="Inter, sans-serif">{i + 1}</text>
          </g>
        );
      })}
      <path d={`M${x + 3 * 62 + 24} ${y} h14`} stroke={INK} strokeWidth="2" strokeDasharray="4 4" opacity=".6" />
      <path d={`M${x + 3 * 62 + 42} ${y - 7} l10 7 l-10 7 Z`} fill={INK} opacity=".75" />
    </g>
  );
}

function Star({ x, y, s = 14 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s / 12})`}
      d="M0 -12 C1 -5 5 -1 12 0 C5 1 1 5 0 12 C-1 5 -5 1 -12 0 C-5 -1 -1 -5 0 -12 Z"
      fill="#fbbf24" stroke={INK} strokeWidth="1.6" strokeLinejoin="round"
    />
  );
}

export function JourneyIllustration({ role = "seeker", className = "" }) {
  const guide = role === "guide";
  return (
    <svg
      viewBox="0 0 640 520"
      role="img"
      aria-label={guide ? "A guide hosting a session and earning" : "A seeker talking to a verified guide on video"}
      className={className}
    >
      <Stepper x={150} y={52} active={guide ? 2 : 1} />
      <Stepper x={118} y={470} active={guide ? 1 : 4} />
      <path d="M96 78 C96 60 110 52 124 52" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 4" opacity=".6" />
      <path d="M96 78 V400 Q96 440 130 456" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 4" opacity=".6" />
      <path d="M520 470 H560 Q576 470 576 454 V320" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 4" opacity=".6" />

      {/* video window */}
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <rect x="318" y="128" width="262" height="238" rx="16" fill="#d9e1f2" transform="translate(14 14)" />
        <rect x="318" y="128" width="262" height="238" rx="16" fill="#eef3fb" />
        <path d="M318 144 a16 16 0 0 1 16 -16 h230 a16 16 0 0 1 16 16 v22 h-262 Z" fill="#2f62c0" />
        <circle cx="338" cy="147" r="4" fill="#ef4444" stroke="none" />
        <circle cx="352" cy="147" r="4" fill="#fbbf24" stroke="none" />
        <circle cx="366" cy="147" r="4" fill="#22c55e" stroke="none" />
        <clipPath id={`win-${role}`}><rect x="321" y="166" width="256" height="198" rx="12" /></clipPath>
      </g>
      <g clipPath={`url(#win-${role})`}>
        {guide ? (
          <Person x={448} y={190} skin="#c98a5e" hair="#1a1a1a" top="#2f62c0" scale={1.05} />
        ) : (
          <Person x={448} y={190} skin="#b8774d" hair="#3b2417" top="#1f8a4c" blazer beard scale={1.05} hand />
        )}
      </g>

      {/* chat bubble over the window */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="262" y="146" width="104" height="30" rx="8" fill="#fff" />
        <path d="M296 176 l8 12 l8 -12" fill="#fff" />
        <path d="M278 158 h60 M278 166 h40" stroke="#6b7a99" strokeWidth="3" fill="none" />
      </g>

      {/* main person at laptop */}
      {guide ? (
        <Person x={170} y={250} skin="#b8774d" hair="#3b2417" top="#1f8a4c" blazer beard />
      ) : (
        <Person x={170} y={250} skin="#c98a5e" hair="#10131c" top="#1f5fbf" />
      )}
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M130 410 L312 410 L292 352 L150 352 Z" fill="#454f68" />
        <circle cx="240" cy="378" r="6" fill="#fff" stroke="none" />
        <path d="M60 436 H330" strokeWidth="3" />
      </g>

      {/* speech / status badge */}
      {guide ? (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M470 78 q0 -22 26 -22 h20 q26 0 26 22 q0 22 -26 22 h-8 l-12 14 l0 -14 q-26 0 -26 -22 Z" fill="#dbe7fb" />
          <text x="508" y="89" textAnchor="middle" fontSize="30" fontWeight="800" fill={INK} fontFamily="Inter, sans-serif" stroke="none">?</text>
        </g>
      ) : (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <rect x="470" y="60" width="86" height="58" rx="12" fill="#22a05a" />
          <path d="M486 118 l-4 16 l20 -16" fill="#22a05a" />
          <path d="M494 90 l14 14 l26 -28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {!guide ? (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M190 176 q0 -20 24 -20 h40 q24 0 24 20 q0 20 -24 20 h-20 l-14 14 l0 -14 q-30 0 -30 -20 Z" fill="#dbe7fb" transform="translate(-52 -12)" />
          <text x="196" y="178" textAnchor="middle" fontSize="28" fontWeight="800" fill={INK} fontFamily="Inter, sans-serif" stroke="none">?</text>
        </g>
      ) : (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <rect x="232" y="130" width="26" height="12" rx="2" fill="#d8f0df" transform="rotate(-10 245 136)" />
          <path d="M270 160 l24 -24 l14 14 l26 -30" fill="none" stroke="#1f8a4c" strokeWidth="5" strokeLinecap="round" />
          <path d="M338 112 l-4 22 l-14 -12 Z" fill="#1f8a4c" />
          <rect x="266" y="168" width="14" height="22" fill="#1f8a4c" />
          <rect x="286" y="158" width="14" height="32" fill="#1f8a4c" />
          <rect x="306" y="146" width="14" height="44" fill="#1f8a4c" />
          <circle cx="352" cy="166" r="20" fill="#e7c36a" />
          <text x="352" y="174" textAnchor="middle" fontSize="22" fontWeight="800" fill={INK} fontFamily="Inter, sans-serif" stroke="none">$</text>
        </g>
      )}

      <Star x={440} y={44} s={16} />
      <Star x={116} y={128} s={13} />
      <Star x={600} y={292} s={11} />
      <Star x={606} y={330} s={14} />
    </svg>
  );
}
