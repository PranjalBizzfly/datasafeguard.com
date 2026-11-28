import type { SceneVariant } from "./SecurityScene";

/** Static SVG rendition of the 3D scene: first paint, reduced-motion and no-WebGL fallback. */
export function ScenePoster({ variant = "home" }: { variant?: SceneVariant }) {
  const id = `sp-${variant}`;
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Illustration of an encrypted data core protected by rings and a shield">
      <defs>
        <radialGradient id={`${id}-c`}><stop offset="0" stopColor="var(--color-teal)" /><stop offset=".6" stopColor="var(--color-brand)" stopOpacity=".6" /><stop offset="1" stopColor="var(--color-brand)" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-s`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--color-sky)" stopOpacity=".55" /><stop offset="1" stopColor="var(--color-brand)" stopOpacity=".15" /></linearGradient>
      </defs>
      <circle cx="200" cy="200" r="120" fill={`url(#${id}-c)`} opacity=".35" />
      <g fill="none" strokeWidth="1.5">
        <ellipse className="orbit" cx="200" cy="200" rx="150" ry="52" stroke="var(--color-indigo)" opacity=".55" transform="rotate(-18 200 200)" />
        <ellipse className="orbit-rev" cx="200" cy="200" rx="120" ry="40" stroke="var(--color-teal)" opacity=".6" transform="rotate(24 200 200)" />
        <ellipse cx="200" cy="200" rx="92" ry="92" stroke="var(--color-sky)" opacity=".25" />
      </g>
      <polygon points="200,150 243,175 243,225 200,250 157,225 157,175" fill="none" stroke="var(--color-sky)" strokeWidth="1.5" opacity=".8" />
      <circle className="pulse" cx="200" cy="200" r="26" fill="var(--color-teal)" opacity=".85" />
      {variant !== "flow" && (
        <path d="M200 118 l58 22 v52 c0 44-28 76-58 88 -30-12-58-44-58-88 v-52z" fill={`url(#${id}-s)`} stroke="var(--color-sky)" strokeOpacity=".6" />
      )}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = i * 2.4, r = 150 + (i % 5) * 8;
        return <circle key={i} cx={200 + Math.cos(a) * r} cy={200 + Math.sin(a) * r * 0.75} r={i % 4 ? 1.6 : 2.6} fill={i % 3 ? "var(--color-sky)" : "var(--color-teal)"} opacity=".7" />;
      })}
    </svg>
  );
}
