import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { CodeBlock, I, Link, SectionHead, go } from '../ui'
import { COURSES, courseById } from './courses'
import { REPORTS, REPORT_SOURCES } from './reports'
import type { Course, Lesson, LBlock } from './types'
import { Icon, Visual } from './visuals'
import { MEDIA } from './net-media'
import { XP, courseStats, isDone, progress, rank, streak, useProgress } from './progress'

const LessonCtx = createContext<{ c: string; l: string } | null>(null)

/* ---------- block renderer ---------- */
function Quiz({ b, n }: { b: Extract<LBlock, { t: 'quiz' }>; n: number }) {
  const [pick, setPick] = useState<number | null>(null)
  const ctx = useContext(LessonCtx)
  const prior = useProgress().quiz[`${ctx?.c}/${ctx?.l}#${n}`]
  const choose = (i: number) => { setPick(i); if (ctx) progress.answer(ctx.c, ctx.l, n, i === b.answer) }
  useEffect(() => setPick(null), [ctx?.l])
  return (
    <div className="my-8 border border-line rounded-lg bg-panel p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="font-mono text-[11px] text-neon tracking-widest">? QUICK CHECK</div>
        {prior !== undefined && pick === null && <span className={`font-mono text-[10px] ${prior ? 'text-neon' : 'text-amber'}`}>{prior ? '✓ solved before · +20xp' : '↻ retry for practice'}</span>}
      </div>
      <p className="font-display text-lg">{b.q}</p>
      <div className="mt-4 space-y-2">
        {b.options.map((o, i) => {
          const state = pick === null ? '' : i === b.answer ? 'border-neon text-neon bg-neon/5' : i === pick ? 'border-crit text-crit bg-crit/5' : 'opacity-50'
          return <button key={i} onClick={() => choose(i)} disabled={pick !== null} className={`w-full text-left px-4 py-2.5 rounded border border-line font-mono text-sm hover:border-neon/50 transition-colors ${state}`}>{String.fromCharCode(97 + i)}) {o}</button>
        })}
      </div>
      {pick !== null && <div className={`mt-4 border-l-2 pl-3 py-2 text-sm ${pick === b.answer ? 'border-neon text-neon' : 'border-amber text-fg/90'}`}>{pick === b.answer ? '✓ Correct. ' : '→ '}{b.why}</div>}
    </div>
  )
}

function Block({ b, n = 0 }: { b: LBlock; n?: number }) {
  switch (b.t) {
    case 'h': return <h2 id={slug(b.v)} className="font-display text-2xl mt-10 mb-3 scroll-mt-24">{b.v}</h2>
    case 'p': return <p className="text-[15px] leading-7 text-fg/90 my-4">{b.v}</p>
    case 'code': return <CodeBlock code={b.v} lang={b.lang} />
    case 'visual': return <Visual id={b.id} caption={b.caption} />
    case 'img': return (
      <figure className="my-8 border border-line rounded-lg overflow-hidden bg-panel2">
        <img src={MEDIA[b.id] ?? b.id} alt={b.caption} className="w-full object-cover" />
        <figcaption className="border-t border-line px-4 py-2 font-mono text-[11px] text-dim">▸ {b.caption}</figcaption>
      </figure>
    )
    case 'term': return (
      <div className="my-6 border border-line bg-[#05080a] rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-line bg-panel">
          <span className="w-2.5 h-2.5 rounded-full bg-crit/80" /><span className="w-2.5 h-2.5 rounded-full bg-amber/80" /><span className="w-2.5 h-2.5 rounded-full bg-neon/80" />
          <span className="ml-2 font-mono text-[11px] text-dim tracking-widest">{b.title}</span>
          <span className="ml-auto font-mono text-[10px] text-neon/70 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />LIVE LOG</span>
        </div>
        <div className="p-4 font-mono text-[12.5px] leading-6 overflow-x-auto">
          {b.lines.map((l, i) => {
            const c = l.k === 'cmd' ? 'text-fg' : l.k === 'ok' ? 'text-neon' : l.k === 'warn' ? 'text-amber' : l.k === 'err' ? 'text-crit' : 'text-dim'
            return <div key={i} className={`termline whitespace-pre ${c}`} style={{ animationDelay: `${i * 0.35}s` }}>{l.k === 'cmd' && <span className="text-neon">$ </span>}{l.k === 'ok' && '[+] '}{l.k === 'warn' && '[!] '}{l.k === 'err' && '[-] '}{l.v}</div>
          })}
          <div className="text-neon">$ <span className="inline-block w-2 h-4 bg-neon align-middle" style={{ animation: 'blink 1s steps(1) infinite' }} /></div>
        </div>
      </div>
    )
    case 'sources': return (
      <div className="my-8 border border-line rounded-lg bg-panel p-5">
        <div className="font-mono text-[11px] text-cyan tracking-widest mb-3">↗ OPEN SOURCES · READ MORE</div>
        <div className="grid sm:grid-cols-2 gap-3">
          {b.v.map((x, i) => (
            <a key={i} href={x.url} target="_blank" rel="noopener noreferrer" className="block border border-line rounded p-3 hover:border-cyan/60 transition-colors">
              <div className="font-display text-sm flex items-center gap-2"><Icon n="link" className="w-4 h-4 text-cyan shrink-0" />{x.label}</div>
              <div className="font-mono text-[11px] text-dim mt-1">{x.note}</div>
            </a>
          ))}
        </div>
      </div>
    )
    case 'badges': return (
      <div className="my-6 flex flex-wrap gap-2.5">
        {b.v.map((x, i) => <span key={i} className="inline-flex items-center gap-2 border border-line bg-panel rounded-full pl-2.5 pr-3.5 py-1.5 font-mono text-[12px] text-fg hover:border-neon/50 transition-colors"><Icon n={x.icon} className="w-4 h-4 text-neon" />{x.label}</span>)}
      </div>
    )
    case 'list': return <ul className="my-4 space-y-2">{b.v.map((l, i) => <li key={i} className="flex items-start gap-2.5 text-[15px] text-fg/90"><span className="text-neon mt-1.5 text-[8px]">▶</span>{l}</li>)}</ul>
    case 'steps': return (
      <ol className="my-6 space-y-3">
        {b.v.map((s, i) => (
          <li key={i} className="flex gap-4 border border-line rounded-lg bg-panel p-4">
            <span className="shrink-0 w-8 h-8 rounded-full border border-neon/50 text-neon font-mono text-sm flex items-center justify-center">{i + 1}</span>
            <div><div className="font-display">{s.title}</div><div className="text-sm text-dim mt-0.5">{s.v}</div></div>
          </li>
        ))}
      </ol>
    )
    case 'cards': return (
      <div className="my-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {b.v.map((c, i) => (
          <div key={i} className="border border-line rounded-lg bg-panel p-5 hover:border-neon/40 transition-colors">
            <div className="w-10 h-10 rounded border border-neon/30 text-neon flex items-center justify-center"><Icon n={c.icon} className="w-5 h-5" /></div>
            <div className="font-display mt-3">{c.title}</div>
            <p className="text-sm text-dim mt-1.5">{c.v}</p>
          </div>
        ))}
      </div>
    )
    case 'table': return (
      <div className="my-6 border border-line rounded-lg overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="bg-panel">{b.head.map(h => <th key={h} className="text-left font-mono text-[11px] text-neon tracking-widest px-4 py-3 border-b border-line">{h.toUpperCase()}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i} className="border-b border-line/60 last:border-0">{r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-mono text-fg' : 'text-dim'}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    )
    case 'note': {
      const style = b.kind === 'warn' ? 'border-crit bg-crit/5 text-crit' : b.kind === 'info' ? 'border-cyan bg-cyan/5 text-cyan' : 'border-neon bg-neon/5 text-neon'
      const label = b.kind === 'warn' ? '⚠ CAUTION' : b.kind === 'info' ? 'ℹ NOTE' : '✓ TIP'
      return <div className={`my-6 border-l-2 pl-4 py-3 pr-4 rounded-r ${style.split(' ').slice(0, 2).join(' ')}`}>
        <div className={`font-mono text-[11px] tracking-widest mb-1 ${style.split(' ')[2]}`}>{label}</div>
        <p className="text-sm text-fg/90">{b.v}</p>
      </div>
    }
    case 'quiz': return <Quiz b={b} n={n} />
  }
}

/* ---------- shared progress bits ---------- */
function Bar({ pct, color = '#39ff88', className = '' }: { pct: number; color?: string; className?: string }) {
  return (
    <div className={`h-1.5 rounded-full bg-line/70 overflow-hidden ${className}`}>
      <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: color, boxShadow: pct ? `0 0 10px ${color}88` : undefined }} />
    </div>
  )
}
const hrs = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60 ? (m % 60) + 'm' : ''}`.trim() : `${m}m`)
const ago = (t: number) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago` }

/* ---------- academy index ---------- */
const PATHS = [
  { title: 'Foundations', note: 'How computers, networks and the web actually work', ids: ['cyber-intro', 'linux-zero-hero', 'networking-internet'] },
  { title: 'Web Hacking', note: 'Tools and vulnerability classes, hands-on', ids: ['burp-suite', 'bug-bounty'] },
  { title: 'Go Pro', note: 'A full hunting methodology, recon to paid report', ids: ['bug-bounty-hunter-2026'] },
]

export function Academy() {
  const s = useProgress()
  const [filter, setFilter] = useState<'all' | 'progress' | 'new' | 'done'>('all')
  const stats = COURSES.map(c => ({ c, st: courseStats(s, c) }))
  const active = stats.filter(x => x.st.started && x.st.pct < 100).sort((a, b) => (s.last?.course === b.c.id ? 1 : 0) - (s.last?.course === a.c.id ? 1 : 0))
  const lessonsDone = stats.reduce((a, x) => a + x.st.done, 0), lessonsAll = stats.reduce((a, x) => a + x.st.total, 0)
  const xp = XP(s)
  const lastC = s.last ? courseById(s.last.course) : undefined
  const lastL = lastC?.chapters.flatMap(ch => ch.lessons).find(l => l.id === s.last!.lesson)
  const shown = stats.filter(({ st }) => filter === 'all' || (filter === 'progress' ? st.started && st.pct < 100 : filter === 'done' ? st.pct === 100 : !st.started))

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="font-mono text-[11px] text-neon tracking-[0.3em]">// THE ACADEMY</div>
      <h1 className="font-display text-4xl md:text-5xl mt-2 max-w-2xl">Free, visual courses from zero to hero</h1>
      <p className="mt-4 text-dim max-w-xl">Structured, hands-on and completely open — the one place you need to go from "what is a cookie?" to landing paid bugs. Your progress saves automatically in this browser.</p>

      {/* learner HUD */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border border-line rounded-lg bg-panel divide-x divide-y md:divide-y-0 divide-line">
        {[
          ['RANK', rank(xp), 'text-neon'],
          ['XP', xp.toLocaleString(), 'text-fg'],
          ['STREAK', `${streak(s)} day${streak(s) === 1 ? '' : 's'}`, 'text-amber'],
          ['LESSONS', `${lessonsDone}/${lessonsAll}`, 'text-cyan'],
        ].map(([k, v, cls]) => (
          <div key={k} className="px-5 py-4">
            <div className="font-mono text-[10px] text-dim tracking-widest">{k}</div>
            <div className={`font-display text-xl mt-1 ${cls}`}>{v}</div>
          </div>
        ))}
      </div>

      {/* continue */}
      {lastC && lastL && (
        <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-5">
          <Link to={`/academy/${lastC.id}/${lastL.id}`} className="group relative border border-neon/40 rounded-lg overflow-hidden bg-panel glow">
            <img src={lastC.hero} alt="" className="absolute inset-0 w-full h-full object-cover duotone opacity-25 group-hover:opacity-35 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-panel via-panel/90 to-transparent" />
            <div className="relative p-6">
              <div className="font-mono text-[11px] text-neon tracking-widest flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" /> PICK UP WHERE YOU LEFT OFF · {ago(s.last!.at)}</div>
              <div className="font-display text-2xl mt-3 group-hover:text-neon transition-colors">{lastL.title}</div>
              <div className="text-sm text-dim mt-1">{lastC.title}</div>
              <Bar pct={courseStats(s, lastC).pct} color={lastC.color} className="mt-5 max-w-sm" />
              <div className="mt-5 inline-flex items-center gap-2 bg-neon text-ink font-mono text-sm font-bold px-5 py-2.5 rounded">continue <I.arrow className="w-4 h-4" /></div>
            </div>
          </Link>
          <div className="border border-line rounded-lg bg-panel p-5">
            <div className="font-mono text-[11px] text-dim tracking-widest mb-4">// IN PROGRESS</div>
            {active.length ? (
              <ul className="space-y-4">
                {active.slice(0, 4).map(({ c, st }) => (
                  <li key={c.id}>
                    <Link to={`/academy/${c.id}/${st.resume.id}`} className="group block">
                      <div className="flex items-center justify-between text-sm"><span className="group-hover:text-neon transition-colors truncate">{c.title}</span><span className="font-mono text-[11px] text-dim ml-3">{st.pct}%</span></div>
                      <Bar pct={st.pct} color={c.color} className="mt-2" />
                      <div className="font-mono text-[10px] text-dim mt-1.5 truncate">next ▸ {st.resume.title}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-dim">Finished everything you started. Pick a new path below.</p>}
          </div>
        </div>
      )}

      {/* learning paths */}
      <div className="mt-14">
        <SectionHead code="// LEARNING PATHS" title="Follow the route, or jump in anywhere" />
        <div className="grid md:grid-cols-3 gap-4">
          {PATHS.map((p, i) => {
            const cs = p.ids.map(id => stats.find(x => x.c.id === id)!).filter(Boolean)
            const done = cs.reduce((a, x) => a + x.st.done, 0), total = cs.reduce((a, x) => a + x.st.total, 0)
            return (
              <div key={p.title} className="border border-line rounded-lg bg-panel p-5 relative">
                <div className="font-mono text-[10px] text-dim tracking-widest">STAGE 0{i + 1}</div>
                <div className="font-display text-lg mt-1">{p.title}</div>
                <p className="text-[13px] text-dim mt-1">{p.note}</p>
                <ol className="mt-4 space-y-2">
                  {cs.map(({ c, st }) => (
                    <li key={c.id}><Link to={`/academy/${c.id}`} className="flex items-center gap-2.5 text-[13px] hover:text-neon transition-colors">
                      <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] shrink-0" style={{ borderColor: st.pct === 100 ? c.color : '#ffffff22', color: c.color, background: st.pct === 100 ? c.color + '22' : undefined }}>{st.pct === 100 ? '✓' : ''}</span>
                      <span className="truncate">{c.title}</span>
                    </Link></li>
                  ))}
                </ol>
                <Bar pct={total ? Math.round((done / total) * 100) : 0} className="mt-5" />
              </div>
            )
          })}
        </div>
      </div>

      {/* catalog */}
      <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
        <SectionHead code="// CATALOG" title="All courses" />
        <div className="flex gap-1 font-mono text-[12px] border border-line rounded p-1 mb-8">
          {(['all', 'progress', 'new', 'done'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded transition-colors ${filter === f ? 'bg-neon text-ink' : 'text-dim hover:text-fg'}`}>{f === 'progress' ? 'in progress' : f === 'new' ? 'not started' : f === 'done' ? 'completed' : 'all'}</button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {shown.map(({ c }) => <CourseCard key={c.id} c={c} />)}
        {!shown.length && <div className="col-span-full border border-dashed border-line rounded-lg py-14 text-center font-mono text-sm text-dim">// nothing here yet</div>}
      </div>

      <div className="mt-14 border border-line rounded-lg bg-panel p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-14 h-14 rounded-lg border border-crit/40 text-crit flex items-center justify-center shrink-0"><Icon n="award" className="w-7 h-7" /></div>
        <div className="flex-1">
          <div className="font-display text-xl">Study real disclosed reports</div>
          <p className="text-sm text-dim mt-1">Annotated breakdowns of famous public bug bounty reports — see exactly how the pros found and wrote them up.</p>
        </div>
        <Link to="/reports" className="bg-crit/90 text-ink font-mono text-sm font-bold px-5 py-3 rounded hover:bg-crit whitespace-nowrap flex items-center gap-2">open reports <I.arrow className="w-4 h-4" /></Link>
      </div>
    </div>
  )
}

function CourseCard({ c }: { c: Course }) {
  const st = courseStats(useProgress(), c)
  const cta = st.pct === 100 ? 'review' : st.started ? 'continue' : 'start'
  return (
    <Link to={st.started && st.pct < 100 ? `/academy/${c.id}/${st.resume.id}` : `/academy/${c.id}`} className="group border border-line rounded-lg overflow-hidden bg-panel hover:bg-panel2 transition-colors flex flex-col">
      <div className="relative aspect-[16/9] bg-panel2 overflow-hidden">
        <img src={c.cover} alt={c.title} className="w-full h-full object-cover duotone group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
        <div className="absolute top-3 left-3 w-11 h-11 rounded-lg border flex items-center justify-center backdrop-blur" style={{ borderColor: c.color + '66', color: c.color, background: '#0c1114cc' }}>
          <Icon n={c.icon} className="w-6 h-6" />
        </div>
        <span className="absolute top-3 right-3 font-mono text-[10px] tracking-widest px-2 py-1 rounded border backdrop-blur" style={{ borderColor: c.color + '66', color: c.color, background: '#0c1114cc' }}>{st.pct === 100 ? '★ COMPLETED' : c.level.toUpperCase()}</span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-xl group-hover:text-neon transition-colors">{c.title}</h3>
        <p className="text-sm text-dim mt-2 flex-1">{c.tagline}</p>
        {st.started && (
          <div className="mt-4">
            <div className="flex justify-between font-mono text-[11px] text-dim mb-1.5"><span>{st.done}/{st.total} lessons</span><span style={{ color: c.color }}>{st.pct}%</span></div>
            <Bar pct={st.pct} color={c.color} />
          </div>
        )}
        <div className="mt-4 flex items-center justify-between font-mono text-[12px] text-dim">
          <span>{c.chapters.length} ch · {st.total} lessons · {hrs(st.mins)}</span>
          <span className="flex items-center gap-1 group-hover:text-neon">{cta} <I.arrow className="w-3.5 h-3.5" /></span>
        </div>
      </div>
    </Link>
  )
}

/* ---------- course overview ---------- */
export function CoursePage({ id }: { id: string }) {
  const s = useProgress()
  const c = courseById(id)
  if (!c) return <div className="mx-auto max-w-3xl px-5 py-28 text-center font-mono text-dim">// course not found</div>
  const st = courseStats(s, c)
  const quizzes = c.chapters.flatMap(ch => ch.lessons).reduce((a, l) => a + l.blocks.filter(b => b.t === 'quiz').length, 0)
  const labs = c.chapters.flatMap(ch => ch.lessons).reduce((a, l) => a + l.blocks.filter(b => b.t === 'term' || b.t === 'code').length, 0)
  return (
    <div>
      <section className="relative border-b border-line overflow-hidden">
        <img src={c.hero} alt="" className="absolute inset-0 w-full h-full object-cover duotone opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        <div className="relative mx-auto max-w-6xl px-5 py-16">
          <Link to="/academy" className="font-mono text-[12px] text-dim hover:text-neon">← all courses</Link>
          <div className="mt-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-lg border flex items-center justify-center" style={{ borderColor: c.color + '66', color: c.color }}><Icon n={c.icon} className="w-7 h-7" /></div>
            <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded border" style={{ borderColor: c.color + '66', color: c.color }}>{c.level.toUpperCase()}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl mt-5 max-w-3xl">{c.title}</h1>
          <p className="mt-4 text-dim max-w-xl">{c.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3 items-center">
            <Link to={`/academy/${c.id}/${st.resume.id}`} className="bg-neon text-ink font-mono text-sm font-bold px-6 py-3 rounded hover:bg-neon/90 flex items-center gap-2">{st.pct === 100 ? 'review course' : st.started ? 'continue' : 'start course'} <I.arrow className="w-4 h-4" /></Link>
            {st.started && st.pct < 100 && <span className="font-mono text-[12px] text-dim">next ▸ <span className="text-fg">{st.resume.title}</span></span>}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] text-dim">
            <span><b className="text-fg font-normal">{c.chapters.length}</b> chapters</span>
            <span><b className="text-fg font-normal">{st.total}</b> lessons</span>
            <span><b className="text-fg font-normal">{hrs(st.mins)}</b> of study</span>
            <span><b className="text-fg font-normal">{quizzes}</b> quiz checks</span>
            <span><b className="text-fg font-normal">{labs}</b> hands-on snippets</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-14 grid lg:grid-cols-[1fr_300px] gap-12">
        <div>
          <SectionHead code="// CURRICULUM" title="What you'll cover" />
          <div className="space-y-8">
            {c.chapters.map((ch, ci) => {
              const d = ch.lessons.filter(l => isDone(s, c.id, l.id)).length
              return (
                <div key={ch.title}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-mono text-[12px] text-neon tracking-widest">{String(ci + 1).padStart(2, '0')} · {ch.title}</div>
                    <span className={`font-mono text-[11px] ${d === ch.lessons.length ? 'text-neon' : 'text-dim'}`}>{d}/{ch.lessons.length}{d === ch.lessons.length ? ' ✓' : ''}</span>
                  </div>
                  <div className="border border-line rounded-lg overflow-hidden">
                    {ch.lessons.map(l => {
                      const done = isDone(s, c.id, l.id), here = st.started && st.resume.id === l.id && st.pct < 100
                      return (
                        <Link key={l.id} to={`/academy/${c.id}/${l.id}`} className={`group flex items-center gap-4 px-4 py-3.5 border-b border-line/60 last:border-0 hover:bg-panel2 transition-colors ${here ? 'bg-neon/5' : ''}`}>
                          <div className={`w-9 h-9 rounded border flex items-center justify-center transition-colors ${done ? 'border-neon/50 bg-neon/10 text-neon' : 'border-line text-dim group-hover:text-neon group-hover:border-neon/40'}`}>{done ? <I.check className="w-4 h-4" /> : <Icon n={l.icon} className="w-4.5 h-4.5" />}</div>
                          <div className="flex-1 min-w-0"><span className={`group-hover:text-neon transition-colors ${done ? 'text-dim' : ''}`}>{l.title}</span>{here && <span className="ml-2 font-mono text-[10px] text-neon border border-neon/40 rounded px-1.5 py-0.5">UP NEXT</span>}</div>
                          <span className="font-mono text-[12px] text-dim">{l.mins}m</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <aside className="space-y-5">
          <div className="lg:sticky lg:top-24 space-y-5">
            <div className="border border-line rounded-lg bg-panel p-5">
              <div className="font-mono text-[11px] text-neon tracking-widest mb-4">// YOUR PROGRESS</div>
              <div className="flex items-end justify-between"><span className="font-display text-4xl" style={{ color: c.color }}>{st.pct}%</span><span className="font-mono text-[11px] text-dim">{st.done}/{st.total} done</span></div>
              <Bar pct={st.pct} color={c.color} className="mt-3" />
              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11px]">
                <div className="border border-line rounded p-2.5"><div className="text-dim">time left</div><div className="text-fg mt-0.5">{hrs(st.left)}</div></div>
                <div className="border border-line rounded p-2.5"><div className="text-dim">quiz score</div><div className="text-fg mt-0.5">{st.quizTotal ? `${st.quizOk}/${st.quizTotal}` : '—'}</div></div>
              </div>
              {st.started && <button onClick={() => { if (confirm('Reset progress for this course?')) progress.reset(c.id) }} className="mt-4 font-mono text-[11px] text-dim hover:text-crit">↺ reset course progress</button>}
            </div>
            <div className="border border-line rounded-lg bg-panel p-5">
              <div className="font-mono text-[11px] text-neon tracking-widest mb-3">// BY THE END YOU CAN</div>
              <ul className="space-y-3">{c.outcomes.map(o => <li key={o} className="flex items-start gap-2.5 text-sm text-fg/90"><I.check className="w-4 h-4 mt-0.5 text-neon shrink-0" />{o}</li>)}</ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

/* ---------- lesson player ---------- */
export function LessonPage({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const s = useProgress()
  const c = courseById(courseId)
  const flat = useMemo(() => c ? c.chapters.flatMap(ch => ch.lessons.map(l => ({ l, chapter: ch.title }))) : [], [c])
  const idx = flat.findIndex(x => x.l.id === lessonId)
  const prev = flat[idx - 1], next = flat[idx + 1]
  const [menu, setMenu] = useState(false)
  const [read, setRead] = useState(0)

  useEffect(() => { if (c && idx >= 0) progress.visit(c.id, lessonId); setMenu(false) }, [c, idx, lessonId])
  useEffect(() => {
    const on = () => { const h = document.documentElement; setRead(Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100)) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [lessonId])
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (!c || (e.target as HTMLElement).closest('input,textarea')) return
      if (e.key === 'ArrowRight' && next) { progress.complete(c.id, lessonId); go(`/academy/${c.id}/${next.l.id}`) }
      if (e.key === 'ArrowLeft' && prev) go(`/academy/${c.id}/${prev.l.id}`)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [c, lessonId, next, prev])

  if (!c) return <div className="mx-auto max-w-3xl px-5 py-28 text-center font-mono text-dim">// course not found</div>
  const cur = flat[idx]
  if (!cur) return <div className="mx-auto max-w-3xl px-5 py-28 text-center font-mono text-dim">// lesson not found</div>
  const lesson: Lesson = cur.l
  const st = courseStats(s, c)
  const done = isDone(s, c.id, lesson.id)
  let qn = 0
  const outline = lesson.blocks.filter(b => b.t === 'h') as { t: 'h'; v: string }[]

  const Syllabus = () => (
    <div className="space-y-5">
      {c.chapters.map(ch => (
        <div key={ch.title}>
          <div className="font-mono text-[10px] text-dim tracking-widest mb-2">{ch.title}</div>
          <ul className="space-y-1 border-l border-line">
            {ch.lessons.map(l => {
              const d = isDone(s, c.id, l.id)
              return (
                <li key={l.id}>
                  <Link to={`/academy/${c.id}/${l.id}`} className={`flex items-center gap-2 pl-3 -ml-px border-l py-1 text-[13px] transition-colors ${l.id === lessonId ? 'border-neon text-neon' : 'border-transparent text-dim hover:text-fg'}`}>
                    <span className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center text-[8px] ${d ? 'bg-neon border-neon text-ink' : 'border-line'}`}>{d ? '✓' : ''}</span>
                    <span className="truncate">{l.title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )

  return (
    <LessonCtx.Provider value={{ c: c.id, l: lesson.id }}>
      {/* reading progress */}
      <div className="fixed top-16 inset-x-0 z-30 h-0.5 bg-transparent pointer-events-none"><div className="h-full bg-neon shadow-[0_0_8px_#39ff88]" style={{ width: `${read}%` }} /></div>

      {/* mobile syllabus bar */}
      <div className="lg:hidden sticky top-16 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <button onClick={() => setMenu(m => !m)} className="w-full px-5 py-3 flex items-center justify-between font-mono text-[12px]">
          <span className="text-dim truncate">{c.title} · <span className="text-fg">{idx + 1}/{flat.length}</span></span>
          <span className="text-neon">{menu ? 'close ✕' : 'syllabus ▾'}</span>
        </button>
        {menu && <div className="max-h-[60vh] overflow-y-auto px-5 pb-5"><Syllabus /></div>}
      </div>

      <div className="mx-auto max-w-6xl px-5 py-10 grid lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_200px] gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Link to={`/academy/${c.id}`} className="flex items-center gap-2 font-mono text-[12px] text-dim hover:text-neon mb-3"><Icon n={c.icon} className="w-4 h-4" style={{ color: c.color }} /> {c.title}</Link>
            <div className="flex justify-between font-mono text-[10px] text-dim mb-1.5"><span>{st.done}/{st.total} complete</span><span style={{ color: c.color }}>{st.pct}%</span></div>
            <Bar pct={st.pct} color={c.color} className="mb-5" />
            <div className="max-h-[64vh] overflow-y-auto pr-2"><Syllabus /></div>
          </div>
        </aside>

        <article className="max-w-2xl min-w-0">
          <div className="font-mono text-[12px] text-dim tracking-widest">LESSON {idx + 1} OF {flat.length} · {cur.chapter} · {lesson.mins} min</div>
          <h1 className="font-display text-3xl md:text-4xl mt-2 flex items-start gap-3">
            <span className="w-11 h-11 rounded-lg border border-neon/30 text-neon flex items-center justify-center shrink-0 mt-1"><Icon n={lesson.icon} className="w-6 h-6" /></span>
            {lesson.title}
          </h1>
          <div className="mt-8">{lesson.blocks.map((b, i) => <Block key={i} b={b} n={b.t === 'quiz' ? qn++ : 0} />)}</div>

          {/* completion */}
          <div className={`mt-14 rounded-lg border p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${done ? 'border-neon/40 bg-neon/5' : 'border-line bg-panel'}`}>
            <div className="flex-1">
              <div className="font-display text-lg">{done ? 'Lesson complete ✓' : 'Finished reading?'}</div>
              <div className="text-sm text-dim mt-0.5">{done ? '+50 xp banked. Keep the streak going.' : 'Mark it done to track progress and earn 50 xp. Tip: press → to complete & continue.'}</div>
            </div>
            <button onClick={() => progress.toggle(c.id, lesson.id)} className={`font-mono text-sm px-5 py-2.5 rounded border transition-colors ${done ? 'border-line text-dim hover:text-fg' : 'border-neon text-neon hover:bg-neon hover:text-ink'}`}>{done ? 'mark unread' : '✓ mark complete'}</button>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {prev ? <button onClick={() => go(`/academy/${c.id}/${prev.l.id}`)} className="text-left border border-line rounded-lg p-4 hover:border-neon/40 transition-colors"><div className="font-mono text-[11px] text-dim">← PREVIOUS</div><div className="font-display mt-1">{prev.l.title}</div></button> : <div />}
            {next ? <button onClick={() => { progress.complete(c.id, lesson.id); go(`/academy/${c.id}/${next.l.id}`) }} className="text-right border border-neon/40 bg-neon/5 rounded-lg p-4 hover:bg-neon/10 transition-colors sm:col-start-2"><div className="font-mono text-[11px] text-neon">COMPLETE & CONTINUE →</div><div className="font-display mt-1">{next.l.title}</div></button>
              : <Link to={`/academy/${c.id}`} onClick={() => progress.complete(c.id, lesson.id)} className="text-right border border-neon/40 bg-neon/5 rounded-lg p-4 sm:col-start-2"><div className="font-mono text-[11px] text-neon">FINISH COURSE ★</div><div className="font-display mt-1">See your results →</div></Link>}
          </div>
        </article>

        {outline.length > 1 && (
          <aside className="hidden xl:block">
            <div className="sticky top-24">
              <div className="font-mono text-[10px] text-dim tracking-widest mb-3">ON THIS PAGE</div>
              <ul className="space-y-2 text-[12px]">
                {outline.map(h => <li key={h.v}><button onClick={() => document.getElementById(slug(h.v))?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="text-left text-dim hover:text-neon transition-colors">{h.v}</button></li>)}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </LessonCtx.Provider>
  )
}

const slug = (v: string) => 'h-' + v.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/* ---------- reports page ---------- */
const SEV: Record<string, string> = { Critical: 'text-crit border-crit/40 bg-crit/10', High: 'text-amber border-amber/40 bg-amber/10', Medium: 'text-cyan border-cyan/40 bg-cyan/10' }
export function Reports() {
  const [type, setType] = useState('all')
  const types = ['all', ...Array.from(new Set(REPORTS.map(r => r.type)))]
  const list = REPORTS.filter(r => type === 'all' || r.type === type)
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <div className="font-mono text-[11px] text-crit tracking-[0.3em]">// REAL DISCLOSED REPORTS</div>
      <h1 className="font-display text-4xl md:text-5xl mt-2">Learn from the legends</h1>
      <p className="mt-4 text-dim max-w-xl">Famous public bug bounty reports, annotated with the one lesson each teaches. These are real, disclosed submissions — read one a day and your instincts will sharpen fast.</p>

      <div className="mt-8 flex flex-wrap gap-2 font-mono text-[12px]">
        {types.map(t => <button key={t} onClick={() => setType(t)} className={`px-3 py-1.5 rounded border ${type === t ? 'border-neon text-neon' : 'border-line text-dim hover:text-fg'}`}>{t}</button>)}
      </div>

      <div className="mt-8 space-y-4">
        {list.map(r => (
          <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="group block border border-line rounded-lg bg-panel hover:bg-panel2 hover:border-neon/30 transition-colors p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${SEV[r.severity]}`}>{r.severity}</span>
              <span className="font-mono text-[11px] text-neon">[{r.type.toUpperCase()}]</span>
              <span className="font-mono text-[11px] text-dim">{r.program}</span>
              <span className="ml-auto font-mono text-[12px] text-neon">{r.bounty} · ▲{r.upvotes}</span>
            </div>
            <h3 className="font-display text-xl mt-3 group-hover:text-neon transition-colors">{r.title}</h3>
            <p className="text-sm text-dim mt-2">{r.summary}</p>
            <div className="mt-3 border-l-2 border-neon/50 pl-3 text-sm text-fg/90"><span className="font-mono text-[11px] text-neon tracking-widest">LESSON · </span>{r.lesson}</div>
            <div className="mt-3 font-mono text-[12px] text-dim group-hover:text-neon flex items-center gap-1">read on HackerOne <I.arrow className="w-3.5 h-3.5" /></div>
          </a>
        ))}
      </div>

      <div className="mt-12 border border-line rounded-lg bg-panel p-6">
        <div className="font-mono text-[11px] text-neon tracking-widest mb-3">// GO DEEPER — CURATED SOURCES</div>
        <ul className="space-y-2">
          {REPORT_SOURCES.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="text-sm text-dim hover:text-neon flex items-center gap-2"><I.arrow className="w-3.5 h-3.5" />{s.label}</a></li>)}
        </ul>
      </div>
    </div>
  )
}
