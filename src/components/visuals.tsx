/**
 * Server-rendered 3D-style illustrations (isometric SVG + CSS motion). No WebGL, no client JS.
 * Each visual is parameterised by the page it sits on, so pages share a language without being identical.
 */

const C = { sky: "var(--color-sky)", teal: "var(--color-teal)", indigo: "var(--color-indigo)", green: "#34D399", blue: "var(--color-brand)", srf: "var(--color-srf)", srf2: "var(--color-srf2)", hair: "var(--color-hair)" };

/** Isometric block: top face + two sides, centred at (x,y), width w, height h. */
function Block({ x, y, w = 120, h = 22, top = C.srf2, left = "var(--color-deep1)", right = "var(--color-deep2)", stroke = C.hair, glow }: { x: number; y: number; w?: number; h?: number; top?: string; left?: string; right?: string; stroke?: string; glow?: string }) {
  const hw = w / 2, q = w / 4;
  const T = `${x},${y - q} ${x + hw},${y} ${x},${y + q} ${x - hw},${y}`;
  const L = `${x - hw},${y} ${x},${y + q} ${x},${y + q + h} ${x - hw},${y + h}`;
  const R = `${x + hw},${y} ${x},${y + q} ${x},${y + q + h} ${x + hw},${y + h}`;
  return (
    <g>
      <polygon points={L} fill={left} stroke={stroke} />
      <polygon points={R} fill={right} stroke={stroke} />
      <polygon points={T} fill={top} stroke={glow ?? stroke} strokeWidth={glow ? 1.5 : 1} />
    </g>
  );
}

function Frame({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
  return (
    <figure className={`scene relative mx-auto w-full max-w-md ${className}`}>
      <svg viewBox="0 0 400 320" className="w-full drop-shadow-[0_30px_50px_color-mix(in_srgb,var(--color-brand)_25%,transparent)]" role="img" aria-label={label}>{children}</svg>
    </figure>
  );
}

/* ───────── Feature visuals: one composition per feature ───────── */
export function FeatureVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "scheduled-hands-free-backups":
      return (
        <Frame label="Illustration: scheduled backup jobs running on a timeline">
          <Block x={200} y={210} w={260} h={18} />
          {[0, 1, 2, 3, 4].map((i) => <g key={i} className="float" style={{ animationDelay: `${i * 0.4}s` }}><Block x={110 + i * 45} y={178 - i * 22} w={54} h={14 + i * 4} top={i === 4 ? "var(--color-lit)" : C.srf2} glow={i === 4 ? C.teal : undefined} /></g>)}
          <g transform="translate(300 70)"><circle r="34" fill="none" stroke={C.sky} strokeOpacity=".5" /><circle r="26" fill={C.srf} stroke={C.hair} /><line x2="0" y2="-16" stroke={C.teal} strokeWidth="2.5" strokeLinecap="round" className="orbit" /><line x2="10" y2="0" stroke={C.sky} strokeWidth="2.5" strokeLinecap="round" /><circle r="3" fill={C.teal} /></g>
          <path d="M110 160 Q200 60 300 104" fill="none" stroke={C.teal} strokeOpacity=".6" className="flow" />
        </Frame>
      );
    case "retention-control":
      return (
        <Frame label="Illustration: snapshot layers ageing out under a retention window">
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={1 - i * 0.14}><Block x={200} y={230 - i * 26} w={200 - i * 10} h={12} top={i < 4 ? C.srf2 : "var(--color-deep3)"} glow={i === 0 ? C.teal : undefined} /></g>)}
          <g stroke={C.indigo} strokeOpacity=".7" fill="none"><path d="M320 230 V100" /><path d="M314 100 h12 M314 230 h12" /></g>
          <text x="332" y="170" fill={C.indigo} fontSize="11" fontFamily="inherit">keep</text>
          <g className="pulse"><circle cx="200" cy="78" r="5" fill="#ef4444" fillOpacity=".55" /></g>
          <text x="214" y="82" fill="var(--color-mut)" fontSize="11">pruned</text>
        </Frame>
      );
    case "tenant-isolation":
      return (
        <Frame label="Illustration: separate isolated databases for each organization">
          {[[120, 190, C.sky], [200, 150, C.teal], [280, 190, C.indigo]].map(([x, y, c], i) => (
            <g key={i} className="float" style={{ animationDelay: `${i * 0.6}s` }}>
              <Block x={x as number} y={y as number} w={86} h={44} glow={c as string} />
              <ellipse cx={x as number} cy={(y as number) - 4} rx="18" ry="7" fill="none" stroke={c as string} strokeOpacity=".8" />
            </g>
          ))}
          <g stroke={C.hair} strokeDasharray="4 6"><path d="M160 120 L160 280" /><path d="M240 120 L240 280" /></g>
        </Frame>
      );
    case "encrypted-vaults":
      return (
        <Frame label="Illustration: an encrypted vault with a lock and write-only key">
          <Block x={200} y={200} w={190} h={70} glow={C.sky} />
          <g transform="translate(200 150)" className="float">
            <rect x="-30" y="-10" width="60" height="46" rx="8" fill={C.srf} stroke={C.teal} />
            <path d="M-17 -10 v-12 a17 17 0 0 1 34 0 v12" fill="none" stroke={C.teal} strokeWidth="5" />
            <circle cy="10" r="5" fill={C.teal} /><rect x="-2" y="12" width="4" height="12" fill={C.teal} />
          </g>
          <g fontFamily="ui-monospace, monospace" fontSize="10" fill={C.sky} opacity=".55">
            <text x="40" y="70">a7f3 9c1e 22b0</text><text x="290" y="96">GCM·256</text><text x="58" y="268">e91d 04aa 7c3f</text>
          </g>
          <path d="M70 90 Q130 120 160 150" fill="none" stroke={C.sky} strokeOpacity=".5" className="flow" />
        </Frame>
      );
    case "roles-rbac-and-audit":
      return (
        <Frame label="Illustration: members with roles connected to an audit log">
          <Block x={200} y={230} w={220} h={14} />
          {[[200, 80], [120, 150], [280, 150]].map(([x, y], i) => (
            <g key={i}><circle cx={x} cy={y} r="22" fill={C.srf2} stroke={i ? C.indigo : C.teal} /><circle cx={x} cy={y - 6} r="7" fill={i ? C.indigo : C.teal} /><path d={`M${x - 11} ${y + 12} a11 9 0 0 1 22 0`} fill={i ? C.indigo : C.teal} /></g>
          ))}
          <path d="M200 102 L120 128 M200 102 L280 128 M120 172 L200 222 M280 172 L200 222" stroke={C.sky} strokeOpacity=".5" className="flow" fill="none" />
          <g fontSize="10" fill="var(--color-mut)"><text x="250" y="262">activity log</text></g>
        </Frame>
      );
    default:
      return (
        <Frame label="Illustration: alerts and reports radiating from a backup job">
          <Block x={200} y={210} w={160} h={40} />
          <g transform="translate(200 120)">
            {[44, 66, 88].map((r, i) => <circle key={r} r={r} fill="none" stroke={C.teal} strokeOpacity={0.5 - i * 0.14} className="pulse" style={{ animationDelay: `${i * 0.5}s` }} />)}
            <path d="M-16 8 h32 l-5-7 v-12 a11 11 0 0 0 -22 0 v12z" fill={C.srf} stroke={C.sky} strokeWidth="2" /><circle cy="14" r="4" fill={C.sky} />
          </g>
          {[[70, 70], [330, 90], [320, 250]].map(([x, y], i) => <g key={i} className="float" style={{ animationDelay: `${i * 0.7}s` }}><rect x={x - 26} y={y - 14} width="52" height="28" rx="6" fill={C.srf2} stroke={C.hair} /><rect x={x - 18} y={y - 5} width="36" height="3" rx="1.5" fill={C.indigo} opacity=".7" /><rect x={x - 18} y={y + 3} width="24" height="3" rx="1.5" fill="var(--color-faint)" /></g>)}
        </Frame>
      );
  }
}

/* ───────── Integration visual: source → encryption → vault data flow ───────── */
export function DataFlowVisual({ source, kind }: { source: string; kind: string }) {
  const accent = kind === "Database" ? C.sky : kind === "Repository" ? C.indigo : C.teal;
  return (
    <Frame label={`Illustration: ${source} data flowing through encryption into an isolated backup vault`}>
      <g className="float"><Block x={90} y={150} w={100} h={60} glow={accent} /></g>
      <text x="90" y="250" textAnchor="middle" fill="var(--color-txt)" fontSize="13" fontWeight="600">{source}</text>
      <g transform="translate(200 120)"><circle r="26" fill={C.srf} stroke={C.teal} /><path d="M-8 -2 v-6 a8 8 0 0 1 16 0 v6" fill="none" stroke={C.teal} strokeWidth="3" /><rect x="-11" y="-3" width="22" height="16" rx="3" fill={C.teal} /></g>
      <text x="200" y="168" textAnchor="middle" fill="var(--color-mut)" fontSize="10">AES-256-GCM</text>
      <g className="float" style={{ animationDelay: ".8s" }}><Block x={310} y={150} w={100} h={60} top="var(--color-lit)" glow={C.teal} /></g>
      <text x="310" y="250" textAnchor="middle" fill="var(--color-txt)" fontSize="13" fontWeight="600">Vault</text>
      <path d="M140 140 Q170 120 174 120" fill="none" stroke={accent} strokeWidth="2" className="flow" />
      <path d="M226 120 Q250 120 262 140" fill="none" stroke={C.teal} strokeWidth="2" className="flow" />
    </Frame>
  );
}

/* ───────── App module visual: floating UI panels arranged per group ───────── */
export function ModuleVisual({ group, name }: { group: string; name: string }) {
  const accent = { Workspace: C.sky, Protection: C.teal, Insight: C.indigo, Team: C.green, Platform: C.sky }[group] ?? C.sky;
  const rows = name.length % 3 + 3;
  return (
    <div className="scene relative mx-auto h-72 w-full max-w-md" aria-hidden="true">
      <div className="absolute inset-0" style={{ transform: "rotateX(18deg) rotateY(-22deg)", transformStyle: "preserve-3d" }}>
        <div className="glass absolute left-6 top-8 h-52 w-72 rounded-2xl p-4" style={{ transform: "translateZ(0px)" }}>
          <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: accent }} /><span className="text-xs text-mut">{name}</span></div>
          <div className="mt-4 space-y-2">{Array.from({ length: rows }).map((_, i) => <div key={i} className="flex items-center gap-2"><span className="h-2 rounded bg-txt/10" style={{ width: `${40 + ((i * 37) % 45)}%` }} /><span className="ml-auto h-2 w-10 rounded" style={{ background: accent, opacity: 0.35 + (i % 2) * 0.3 }} /></div>)}</div>
        </div>
        <div className="glass float absolute right-4 top-2 h-24 w-36 rounded-xl p-3" style={{ transform: "translateZ(60px)" }}>
          <p className="text-[10px] uppercase tracking-wider text-faint">{group}</p>
          <svg viewBox="0 0 100 36" className="mt-2 w-full"><path d={`M0 30 L20 ${22 - rows} L40 26 L60 ${12 + rows} L80 8 L100 14`} fill="none" stroke={accent} strokeWidth="2" /></svg>
        </div>
        <div className="glass float absolute bottom-2 left-20 h-16 w-40 rounded-xl p-3" style={{ transform: "translateZ(90px)", animationDelay: "1s" }}>
          <div className="h-2 w-3/4 rounded bg-txt/15" /><div className="mt-2 h-2 w-1/2 rounded" style={{ background: accent, opacity: 0.6 }} />
        </div>
      </div>
    </div>
  );
}

/* ───────── Orbit visual for industries / use cases (seeded so each page differs) ───────── */
export function OrbitVisual({ seed, label }: { seed: string; label: string }) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const n = 5 + (h % 4), tilt = (h % 40) - 20;
  const palette = [C.sky, C.teal, C.indigo, C.green];
  return (
    <Frame label={label}>
      <g transform={`rotate(${tilt} 200 160)`}>
        <ellipse cx="200" cy="160" rx="150" ry="50" fill="none" stroke={C.indigo} strokeOpacity=".35" />
        <ellipse cx="200" cy="160" rx="105" ry="34" fill="none" stroke={C.teal} strokeOpacity=".35" />
        <g className="orbit">{Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2 + (h % 7); return <circle key={i} cx={200 + Math.cos(a) * 150} cy={160 + Math.sin(a) * 50} r={i % 2 ? 5 : 7} fill={palette[(i + h) % 4]} />; })}</g>
      </g>
      <g className="float"><path d="M200 102 l46 17 v40 c0 34-22 58-46 68 -24-10-46-34-46-68 v-40z" fill="var(--color-ink)" stroke={C.sky} strokeOpacity=".7" /><path d="M184 160 l12 12 22-24" fill="none" stroke={C.teal} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
    </Frame>
  );
}

/* ───────── Compact topic glyph for long-form pages (learn/guides/glossary/cron/faq) ───────── */
export function TopicGlyph({ seed }: { seed: string }) {
  let h = 0; for (const ch of seed) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const layers = 3 + (h % 3);
  return (
    <svg viewBox="0 0 160 120" className="h-28 w-36" aria-hidden="true">
      {Array.from({ length: layers }).map((_, i) => <g key={i} opacity={1 - i * 0.15}><Block x={80} y={86 - i * 16} w={110 - i * 8} h={8} glow={i === layers - 1 ? [C.sky, C.teal, C.indigo][h % 3] : undefined} /></g>)}
    </svg>
  );
}
