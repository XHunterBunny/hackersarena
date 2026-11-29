import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, img, type Category, type Post } from './data'
import logoMark from './assets/hackers-arena-mark.png'
import logoFull from './assets/hackers-arena-logo.png'

/* ---------- tiny hash router ---------- */
export function useRoute() {
  const [path, setPath] = useState(() => window.location.hash.slice(1) || '/')
  useEffect(() => {
    const on = () => { setPath(window.location.hash.slice(1) || '/'); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}
export function go(to: string) { window.location.hash = to }
export function Link({ to, className, children, onClick }: { to: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  return <a href={'#' + to} className={className} onClick={onClick}>{children}</a>
}

/* ---------- Hackers Arena brand mark ---------- */
export function BrandLogo({ compact = false, full = false }: { compact?: boolean; full?: boolean }) {
  if (full) {
    return (
      <img
        src={logoFull}
        alt="Hackers Arena — Learn · Hack · Compete"
        className="h-28 w-auto object-contain select-none drop-shadow-[0_0_18px_rgba(57,255,136,0.2)]"
      />
    )
  }
  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <img
        src={logoMark}
        alt="Hackers Arena"
        className={`${compact ? 'w-8 h-8' : 'w-10 h-10'} object-contain shrink-0 drop-shadow-[0_0_10px_rgba(57,255,136,0.35)] transition-transform duration-300 group-hover:scale-105`}
      />
      <span className="flex flex-col leading-none">
        <span className={`${compact ? 'text-base' : 'text-[18px]'} font-display font-bold tracking-tight text-fg`}>
          Hackers<span className="text-neon text-glow ml-1">Arena</span><span className="font-mono text-neon text-sm blink ml-0.5">_</span>
        </span>
        {!compact && (
          <span className="font-mono text-[9px] tracking-[0.2em] text-dim mt-0.5 group-hover:text-cyan transition-colors">
            LEARN • HACK • COMPETE
          </span>
        )}
      </span>
    </span>
  )
}

/* ---------- inline icons ---------- */
export const I = {
  terminal: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>,
  search: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
  clock: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 16 14" /></svg>,
  copy: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>,
  check: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12" /></svg>,
  arrow: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
  menu: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>,
  x: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
  bug: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" /><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4" /></svg>,
  book: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
  chevron: (p: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9" /></svg>,
}

/* ---------- badges ---------- */
export function CategoryBadge({ c }: { c: Category }) {
  const cat = CATEGORIES[c]
  return <span className={`font-mono text-[11px] tracking-widest ${cat.color}`}>[{cat.code}]</span>
}
const SEV: Record<string, string> = { Critical: 'text-crit border-crit/40 bg-crit/10', High: 'text-amber border-amber/40 bg-amber/10', Medium: 'text-cyan border-cyan/40 bg-cyan/10', Low: 'text-dim border-line bg-white/5' }
export function SeverityBadge({ s, cvss }: { s: string; cvss?: number }) {
  return <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${SEV[s]}`}>{s}{cvss ? ` · ${cvss.toFixed(1)}` : ''}</span>
}

/* ---------- post card ---------- */
export function PostCard({ p }: { p: Post }) {
  return (
    <Link to={`/post/${p.slug}`} className="group block border border-line bg-panel hover:bg-panel2 transition-colors overflow-hidden">
      <div className="relative aspect-[16/9] bg-panel2 overflow-hidden">
        <img src={img(p.img, 800, 450)} alt={p.title} loading="lazy" className="w-full h-full object-cover duotone group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <CategoryBadge c={p.category} />
          {p.severity && <SeverityBadge s={p.severity} cvss={p.cvss} />}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg leading-snug group-hover:text-neon transition-colors">{p.title}</h3>
        <p className="mt-2 text-sm text-dim line-clamp-2">{p.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-[12px] text-dim font-mono">
          <span>{p.author}</span>
          <span className="flex items-center gap-1"><I.clock className="w-3.5 h-3.5" /> {p.read}m</span>
        </div>
      </div>
    </Link>
  )
}

/* ---------- progress ring ---------- */
export function Ring({ value, color, size = 64 }: { value: number; color: string; size?: number }) {
  const r = (size - 8) / 2, c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#1c2a2f" strokeWidth="6" fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      <text x="50%" y="50%" dy="0.35em" textAnchor="middle" className="rotate-90 font-mono" style={{ transformOrigin: 'center', fontSize: 13, fill: '#d8e6e1' }}>{value}%</text>
    </svg>
  )
}

/* ---------- code block ---------- */
export function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [done, setDone] = useState(false)
  return (
    <div className="my-6 border border-line bg-[#080c0d] rounded overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-line bg-panel">
        <span className="font-mono text-[11px] text-dim tracking-widest">{lang.toUpperCase()}</span>
        <button onClick={() => { navigator.clipboard?.writeText(code); setDone(true); setTimeout(() => setDone(false), 1400) }}
          className="flex items-center gap-1.5 font-mono text-[11px] text-dim hover:text-neon transition-colors">
          {done ? <><I.check className="w-3.5 h-3.5 text-neon" /> copied</> : <><I.copy className="w-3.5 h-3.5" /> copy</>}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-fg"><code>{code}</code></pre>
    </div>
  )
}

export function SectionHead({ code, title, cta }: { code: string; title: string; cta?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-8 border-b border-line pb-4">
      <div>
        <div className="font-mono text-[11px] text-neon tracking-[0.3em]">{code}</div>
        <h2 className="font-display text-2xl md:text-3xl mt-2">{title}</h2>
      </div>
      {cta}
    </div>
  )
}

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  return ref
}
