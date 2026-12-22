export default function RobotCharacter({ mood = 'idle' }) {
  const isListening = mood === 'listening';
  const isThinking = mood === 'thinking';
  const isWorking = mood === 'working';
  const isSuccess = mood === 'successful';
  const isError = mood === 'error';

  const bodyMotionClass = isWorking
    ? 'animate-bot-work'
    : isSuccess
      ? 'animate-bot-happy'
      : 'animate-bot-float';

  const auraColor = isError
    ? 'from-rose-500/25 via-amber-500/15 to-transparent'
    : isSuccess
      ? 'from-emerald-400/25 via-cyan-400/20 to-purple-500/20'
      : isListening
        ? 'from-cyan-400/35 via-blue-500/25 to-purple-500/25'
        : isThinking
          ? 'from-purple-500/35 via-indigo-500/25 to-cyan-400/20'
          : 'from-blue-500/25 via-purple-600/20 to-cyan-400/15';

  const visorStroke = isError
    ? '#fb7185'
    : isSuccess
      ? '#34d399'
      : isThinking
        ? '#c084fc'
        : '#38bdf8';

  const eyeColor = isError
    ? '#fb7185'
    : isSuccess
      ? '#34d399'
      : isThinking
        ? '#c084fc'
        : '#00e5ff';

  return (
    <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 select-none">
      {/* Ambient 3D volumetric glow */}
      <div
        className={`absolute inset-3 rounded-full bg-radial ${auraColor} blur-2xl transition-all duration-500`}
      />

      {/* Listening pulse rings */}
      {isListening && (
        <>
          <span className="absolute h-56 w-56 animate-ping rounded-full border border-cyan-400/35" />
          <span className="absolute h-64 w-64 animate-pulse rounded-full border border-purple-400/30" />
        </>
      )}

      {/* Thinking orbiting neural halo */}
      {isThinking && (
        <div className="animate-orbit-slow pointer-events-none absolute inset-4">
          <span className="absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
          <span className="absolute bottom-4 left-6 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]" />
          <span className="absolute right-6 bottom-6 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" />
        </div>
      )}

      <svg
        viewBox="0 0 320 320"
        className={`relative z-10 h-full w-full drop-shadow-[0_18px_35px_rgba(0,212,255,0.18)] ${bodyMotionClass}`}
        role="img"
        aria-label={`AutoBot AI robot character in ${mood} state`}
      >
        <defs>
          {/* 3D Navy Metallic Shell */}
          <linearGradient id="navyShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2952" />
            <stop offset="45%" stopColor="#0f1736" />
            <stop offset="100%" stopColor="#070b1a" />
          </linearGradient>

          {/* 3D Specular Rim */}
          <linearGradient id="electricRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>

          {/* Visor Glass */}
          <linearGradient id="visorGlass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#09132b" />
            <stop offset="100%" stopColor="#030712" />
          </linearGradient>

          {/* Desk Holo Gradient */}
          <linearGradient id="holoDesk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.15" />
          </linearGradient>

          {/* Eye Glow Filter */}
          <filter id="neonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground Shadow */}
        <ellipse
          cx="160"
          cy="294"
          rx="76"
          ry="11"
          fill="#020617"
          opacity="0.75"
        />

        {/* Antenna & Neural Beacon */}
        <line
          x1="160"
          y1="30"
          x2="160"
          y2="52"
          stroke="url(#electricRim)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle
          cx="160"
          cy="24"
          r="7"
          fill={eyeColor}
          filter="url(#neonGlow)"
        />

        {/* Left & Right Ear Audio Sensors (Headset style) */}
        <rect
          x="74"
          y="88"
          width="16"
          height="36"
          rx="8"
          fill="url(#navyShell)"
          stroke={isListening ? '#00e5ff' : '#3b82f6'}
          strokeWidth={isListening ? '2.5' : '1.5'}
        />
        <rect
          x="230"
          y="88"
          width="16"
          height="36"
          rx="8"
          fill="url(#navyShell)"
          stroke={isListening ? '#00e5ff' : '#8b5cf6'}
          strokeWidth={isListening ? '2.5' : '1.5'}
        />

        {/* 3D Robot Head */}
        <g
          transform={
            isListening
              ? 'rotate(-4 160 106)'
              : isThinking
                ? 'rotate(3 160 106)'
                : undefined
          }
        >
          <rect
            x="86"
            y="50"
            width="148"
            height="104"
            rx="34"
            fill="url(#navyShell)"
            stroke="url(#electricRim)"
            strokeWidth="2.5"
          />
          {/* Top Headlight / Specular Highlight */}
          <path
            d="M 114 58 Q 160 52 206 58"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Dark Digital Visor */}
          <rect
            x="100"
            y="68"
            width="120"
            height="68"
            rx="22"
            fill="url(#visorGlass)"
            stroke={visorStroke}
            strokeWidth="2"
          />

          {/* Visor Scan Beam when Working */}
          {isWorking && (
            <rect
              x="150"
              y="72"
              width="20"
              height="60"
              rx="8"
              fill="#00e5ff"
              opacity="0.18"
              className="animate-scan-sweep"
            />
          )}

          {/* Expressive Digital Eyes */}
          <g filter="url(#neonGlow)">
            {isSuccess ? (
              /* Happy crescent eyes */
              <>
                <path
                  d="M 120 104 Q 133 88 146 104"
                  fill="none"
                  stroke={eyeColor}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 174 104 Q 187 88 200 104"
                  fill="none"
                  stroke={eyeColor}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </>
            ) : isError ? (
              /* Concerned angled eyes */
              <>
                <path
                  d="M 119 94 L 145 103"
                  stroke={eyeColor}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="132" cy="107" r="6" fill={eyeColor} />
                <path
                  d="M 201 94 L 175 103"
                  stroke={eyeColor}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="188" cy="107" r="6" fill={eyeColor} />
              </>
            ) : isThinking ? (
              /* Thinking scanning eyes + animated dots */
              <>
                <rect
                  x="122"
                  y="93"
                  width="20"
                  height="14"
                  rx="7"
                  fill={eyeColor}
                />
                <rect
                  x="178"
                  y="89"
                  width="20"
                  height="18"
                  rx="9"
                  fill={eyeColor}
                />
                <circle cx="148" cy="122" r="2.5" fill="#38bdf8" />
                <circle cx="160" cy="122" r="2.5" fill="#a855f7" />
                <circle cx="172" cy="122" r="2.5" fill="#38bdf8" />
              </>
            ) : (
              /* Idle / Listening / Working expressive glowing eyes */
              <g className={isListening || isWorking ? '' : 'animate-bot-blink'}>
                <rect
                  x="120"
                  y={isWorking ? '94' : '89'}
                  width="24"
                  height={isWorking ? '16' : isListening ? '26' : '22'}
                  rx="11"
                  fill={eyeColor}
                />
                <rect
                  x="176"
                  y={isWorking ? '94' : '89'}
                  width="24"
                  height={isWorking ? '16' : isListening ? '26' : '22'}
                  rx="11"
                  fill={eyeColor}
                />
                {/* Eye pupils / highlights */}
                <circle cx="128" cy="96" r="3.5" fill="#ffffff" opacity="0.85" />
                <circle cx="184" cy="96" r="3.5" fill="#ffffff" opacity="0.85" />
              </g>
            )}
          </g>

          {/* Subtle digital smile / status bar */}
          <path
            d={
              isSuccess
                ? 'M 145 121 Q 160 130 175 121'
                : isError
                  ? 'M 147 125 Q 160 119 173 125'
                  : 'M 148 122 Q 160 125 172 122'
            }
            fill="none"
            stroke={eyeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>

        {/* Articulated Neck */}
        <rect
          x="146"
          y="154"
          width="28"
          height="14"
          rx="6"
          fill="#0f172a"
          stroke="#3b82f6"
          strokeWidth="1.5"
        />

        {/* 3D Torso */}
        <path
          d="M 104 176 Q 104 166 116 166 L 204 166 Q 216 166 216 176 L 208 240 Q 206 254 192 254 L 128 254 Q 114 254 112 240 Z"
          fill="url(#navyShell)"
          stroke="url(#electricRim)"
          strokeWidth="2.2"
        />

        {/* Chest Core / AI Reactor */}
        <circle
          cx="160"
          cy="206"
          r="19"
          fill="#050814"
          stroke="url(#electricRim)"
          strokeWidth="2"
        />
        <circle
          cx="160"
          cy="206"
          r="10"
          fill={eyeColor}
          opacity={isWorking || isListening ? '0.95' : '0.75'}
          filter="url(#neonGlow)"
        />

        {/* Left Arm */}
        <g className={isWorking ? 'animate-arm-left' : ''}>
          <rect
            x="76"
            y="178"
            width="22"
            height="58"
            rx="11"
            fill="url(#navyShell)"
            stroke="#38bdf8"
            strokeWidth="1.8"
          />
          <circle cx="87" cy="236" r="8" fill="#1e2952" stroke="#38bdf8" strokeWidth="1.5" />
        </g>

        {/* Right Arm */}
        <g className={isWorking ? 'animate-arm-right' : ''}>
          <rect
            x="222"
            y="178"
            width="22"
            height="58"
            rx="11"
            fill="url(#navyShell)"
            stroke="#a855f7"
            strokeWidth="1.8"
          />
          <circle cx="233" cy="236" r="8" fill="#1e2952" stroke="#a855f7" strokeWidth="1.5" />
        </g>

        {/* Floating Holographic Office Console */}
        <g>
          <path
            d="M 74 260 L 246 260 L 266 280 L 54 280 Z"
            fill="url(#holoDesk)"
            stroke="url(#electricRim)"
            strokeWidth="1.5"
          />
          {/* Mini Holo Screen Left */}
          <rect
            x="84"
            y="246"
            width="38"
            height="14"
            rx="3"
            fill="#0b132b"
            stroke="#00d4ff"
            strokeWidth="1.2"
            opacity="0.9"
          />
          <line x1="90" y1="251" x2="114" y2="251" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="90" y1="255" x2="108" y2="255" stroke="#8b5cf6" strokeWidth="1.5" />

          {/* Mini Holo Screen Right */}
          <rect
            x="198"
            y="246"
            width="38"
            height="14"
            rx="3"
            fill="#0b132b"
            stroke="#a855f7"
            strokeWidth="1.2"
            opacity="0.9"
          />
          <line x1="204" y1="251" x2="228" y2="251" stroke="#c084fc" strokeWidth="1.5" />
          <line x1="204" y1="255" x2="220" y2="255" stroke="#38bdf8" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
