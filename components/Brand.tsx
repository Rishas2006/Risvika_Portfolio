import { portfolio } from "@/data/portfolio";
// @ts-ignore -- CSS side-effect imports are handled by the app bundler.
import "./brand.css";

// RM monogram with an orbit swoosh inside a glowing badge.
export function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg
      className="logo"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${portfolio.name} logo`}
    >
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b8c6e8" />
        </linearGradient>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4db3ff" />
          <stop offset="1" stopColor="#1f5cff" />
        </linearGradient>
        <linearGradient id="og" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1f5cff" />
          <stop offset="1" stopColor="#7fd3ff" />
        </linearGradient>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fc4ff" />
          <stop offset="1" stopColor="#6a4dff" />
        </linearGradient>
      </defs>
      <circle
        className="ring"
        cx="50"
        cy="50"
        r="46"
        fill="#07122b"
        stroke="url(#lg)"
        strokeWidth="3"
      />
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="#2fc4ff"
        strokeOpacity=".25"
      />
      <g transform="translate(14,31) scale(.45)">
        <g fill="none" strokeLinejoin="miter">
          <path
            className="draw1"
            pathLength={100}
            d="M14 74V14h34c14 0 20 8 20 18s-6 18-20 18H14M42 50l26 24"
            stroke="url(#rg)"
            strokeWidth="12"
          />
          <path
            className="draw1"
            pathLength={100}
            d="M83 74V14l26 34 26-34v60"
            stroke="url(#mg)"
            strokeWidth="12"
          />
        </g>
        <path
          className="orb"
          pathLength={100}
          d="M6 66C-8 44 34 4 108 5c28 1 42 9 32 26"
          fill="none"
          stroke="url(#og)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          className="node"
          d="M148 0l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4z"
          fill="#8fd8ff"
        />
      </g>
    </svg>
  );
}

// Logo + two-line wordmark: first name white, surname cyan.
export default function Brand() {
  const [first, ...rest] = portfolio.name.split(" ");
  return (
    <>
      <Logo />
      <span className="brand-name">
        <span>{first}</span>
        <b>{rest.join(" ")}</b>
      </span>
    </>
  );
}
