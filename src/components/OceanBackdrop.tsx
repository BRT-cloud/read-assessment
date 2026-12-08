const BUBBLES = [
  { left: '7%', size: 14, duration: '15s', delay: '0s' },
  { left: '18%', size: 9, duration: '19s', delay: '3s' },
  { left: '31%', size: 18, duration: '22s', delay: '1.5s' },
  { left: '47%', size: 11, duration: '17s', delay: '5s' },
  { left: '63%', size: 15, duration: '21s', delay: '2s' },
  { left: '78%', size: 10, duration: '16s', delay: '4s' },
  { left: '91%', size: 16, duration: '23s', delay: '0.8s' },
];

interface SharkConfig {
  id: string;
  direction: 'right' | 'left';
  top: string;
  width: number;
  duration: string;
  delay: string;
  opacity: number;
  fill: string;
  bellyFill: string;
}

const SHARKS: SharkConfig[] = [
  {
    id: 'shark-lead',
    direction: 'right',
    top: '20%',
    width: 190,
    duration: '26s',
    delay: '-4s',
    opacity: 0.52,
    fill: '#042f4b',
    bellyFill: '#1a6a91',
  },
  {
    id: 'shark-deep',
    direction: 'left',
    top: '63%',
    width: 155,
    duration: '33s',
    delay: '-14s',
    opacity: 0.38,
    fill: '#032238',
    bellyFill: '#115173',
  },
  {
    id: 'shark-distant',
    direction: 'right',
    top: '44%',
    width: 112,
    duration: '42s',
    delay: '-26s',
    opacity: 0.28,
    fill: '#063d60',
    bellyFill: '#217da8',
  },
];

function SharkGraphic({
  width,
  direction,
  fill,
  bellyFill,
}: {
  width: number;
  direction: 'right' | 'left';
  fill: string;
  bellyFill: string;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.42)}
      viewBox="0 0 220 92"
      fill="none"
      style={{
        transform: direction === 'left' ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Animated tail fin */}
      <g className="animate-shark-tail">
        <path
          d="M50 48 L12 18 C18 32 22 41 26 48 C21 56 17 65 10 76 L50 54 Z"
          fill={fill}
        />
      </g>

      {/* Top dorsal fin */}
      <path
        d="M104 32 C108 16 119 6 128 4 C124 16 125 26 132 34 Z"
        fill={fill}
      />

      {/* Secondary small dorsal fin */}
      <path d="M68 38 C71 31 76 28 80 28 C78 33 78 36 81 39 Z" fill={fill} />

      {/* Main sleek shark body */}
      <path
        d="M44 49 C64 34 102 28 142 32 C173 35 198 41 214 50 C200 57 178 63 148 64 C112 65 74 60 44 52 Z"
        fill={fill}
      />

      {/* Lighter underbelly highlight */}
      <path
        d="M66 53 C96 58 134 60 166 58 C184 57 198 54 208 51 C194 59 172 64 144 64 C112 64 82 59 66 53 Z"
        fill={bellyFill}
        opacity="0.7"
      />

      {/* Pectoral fin */}
      <path
        d="M132 56 C122 69 110 79 100 84 C114 81 130 74 146 60 Z"
        fill={fill}
      />

      {/* Gill slits */}
      <path
        d="M156 44 C155 48 155 51 156 54 M162 44 C161 48 161 51 162 54 M168 45 C167 48 167 51 168 53"
        stroke="#7dd3fc"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Subtle eye */}
      <circle cx="187" cy="46" r="2.2" fill="#bae6fd" opacity="0.75" />
    </svg>
  );
}

export function OceanBackdrop() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Sunlit ocean depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0d89b0 0%, #0a6791 30%, #08476b 68%, #052a42 100%)',
        }}
      />

      {/* Underwater sunlit rays from top surface */}
      <div
        className="absolute inset-x-0 top-0 h-[62vh] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% -10%, rgba(165, 243, 252, 0.7), transparent 72%), radial-gradient(ellipse 40% 45% at 18% 0%, rgba(125, 211, 252, 0.45), transparent 65%), radial-gradient(ellipse 42% 45% at 84% 4%, rgba(103, 232, 249, 0.35), transparent 68%)',
        }}
      />

      {/* Swimming sharks motion graphics */}
      {SHARKS.map((shark) => (
        <div
          key={shark.id}
          className={`absolute left-0 ${
            shark.direction === 'right' ? 'animate-shark-right' : 'animate-shark-left'
          }`}
          style={{
            top: shark.top,
            opacity: shark.opacity,
            animationDuration: shark.duration,
            animationDelay: shark.delay,
          }}
        >
          <SharkGraphic
            width={shark.width}
            direction={shark.direction}
            fill={shark.fill}
            bellyFill={shark.bellyFill}
          />
        </div>
      ))}

      {/* Rising ocean bubbles */}
      {BUBBLES.map((bubble, idx) => (
        <span
          key={idx}
          className="animate-bubble absolute -bottom-10 rounded-full border border-white/40 bg-white/15"
          style={{
            left: bubble.left,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDuration: bubble.duration,
            animationDelay: bubble.delay,
          }}
        />
      ))}

      {/* Back ocean wave silhouette */}
      <svg
        className="animate-wave-reverse absolute bottom-0 left-0 w-[108%] h-48 sm:h-64 opacity-30"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path
          fill="#032136"
          d="M0,128 C180,72 340,176 540,132 C740,88 920,42 1140,104 C1280,144 1370,122 1440,98 L1440,240 L0,240 Z"
        />
      </svg>

      {/* Front seabed / wave crest silhouette */}
      <svg
        className="animate-wave-slow absolute bottom-0 left-0 w-[108%] h-36 sm:h-48 opacity-45"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          fill="#021829"
          d="M0,96 C220,152 420,44 680,108 C940,172 1160,64 1440,112 L1440,200 L0,200 Z"
        />
      </svg>
    </div>
  );
}
