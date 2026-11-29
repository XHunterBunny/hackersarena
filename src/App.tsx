import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES, CHEATS, POSTS, SESSIONS, TICKER, TRACKS, img, type Category, type Post } from './data'
import { BrandLogo, CategoryBadge, CodeBlock, I, Link, PostCard, Ring, SectionHead, SeverityBadge, go, useRoute } from './ui'
import { Academy, CoursePage, LessonPage, Reports } from './academy/Academy'
import { COURSES } from './academy/courses'
import { Icon } from './academy/visuals'

/* ============================= NAV ============================= */
const NAV: { to: string; label: string }[] = [
  { to: '/academy', label: 'Academy' },
  { to: '/blog', label: 'Blog' },
  { to: '/writeups', label: 'Writeups' },
  { to: '/reports', label: 'Reports' },
  { to: '/learn', label: 'Learn' },
  { to: '/teach', label: 'Teach' },
]

function Navbar({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <BrandLogo />
        </Link>
        <nav className="hidden md:flex items-center gap-7 font-mono text-[13px]">
          {NAV.map(n => <Link key={n.to} to={n.to} className="text-dim hover:text-neon transition-colors">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={onSearch} className="flex items-center gap-2 border border-line px-3 py-1.5 rounded font-mono text-[12px] text-dim hover:border-neon/50 hover:text-fg transition-colors">
            <I.search className="w-3.5 h-3.5" /> <span className="hidden sm:inline">search</span> <kbd className="hidden sm:inline text-[10px] border border-line rounded px-1">⌘K</kbd>
          </button>
          <button className="md:hidden text-dim" onClick={() => setOpen(o => !o)}>{open ? <I.x className="w-6 h-6" /> : <I.menu className="w-6 h-6" />}</button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-line bg-panel px-5 py-3 flex flex-col gap-3 font-mono text-sm">
          {NAV.map(n => <Link key={n.to} to={n.to} className="text-dim hover:text-neon" onClick={() => setOpen(false)}>{n.label}</Link>)}
        </nav>
      )}
    </header>
  )
}

/* ============================= SEARCH ============================= */
function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const results = q.length > 1 ? POSTS.filter(p => (p.title + p.excerpt + p.tags.join(' ')).toLowerCase().includes(q.toLowerCase())).slice(0, 6) : []
  return (
    <div className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4" onClick={onClose}>
      <div className="w-full max-w-xl border border-line bg-panel rounded glow" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
          <I.search className="w-4 h-4 text-neon" />
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="grep the archive…" className="flex-1 bg-transparent outline-none font-mono text-sm placeholder:text-dim" />
          <button onClick={onClose}><I.x className="w-4 h-4 text-dim hover:text-fg" /></button>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {results.map(p => (
            <Link key={p.slug} to={`/post/${p.slug}`} onClick={onClose} className="flex items-center gap-3 px-4 py-3 border-b border-line/60 hover:bg-panel2">
              <CategoryBadge c={p.category} />
              <span className="text-sm truncate">{p.title}</span>
            </Link>
          ))}
          {q.length > 1 && results.length === 0 && <div className="px-4 py-6 text-center text-dim font-mono text-sm">no matches · try "idor", "llm", "oscp"</div>}
          {q.length <= 1 && <div className="px-4 py-6 text-center text-dim font-mono text-xs">start typing to search {POSTS.length} posts</div>}
        </div>
      </div>
    </div>
  )
}

/* ============================= FOOTER ============================= */
function Footer() {
  const [email, setEmail] = useState('')
  const [sub, setSub] = useState<string | null>(() => {
    try { return localStorage.getItem('nullroot.newsletter.v1') } catch { return null }
  })
  const [err, setErr] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setErr('enter a valid email address')
      return
    }
    setErr('')
    setSub(clean)
    try { localStorage.setItem('nullroot.newsletter.v1', clean) } catch { /* private mode */ }
    setEmail('')
  }

  return (
    <footer className="border-t border-line bg-panel mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <BrandLogo full />
          <p className="mt-3 text-sm text-dim max-w-sm">An open, community-run blog for cybersecurity & AI. Read, learn, hunt, and teach. Contributions welcome — no gatekeeping.</p>
          {sub ? (
            <div className="mt-5 flex items-center justify-between max-w-sm border border-neon/40 bg-neon/5 rounded px-3 py-2 font-mono text-xs text-neon">
              <span className="truncate">✓ subscribed ({sub})</span>
              <button type="button" onClick={() => { setSub(null); try { localStorage.removeItem('nullroot.newsletter.v1') } catch {} }} className="text-dim hover:text-fg ml-3 shrink-0">change</button>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-5 max-w-sm">
              <div className="flex border border-line rounded overflow-hidden focus-within:border-neon/60">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@domain.tld" className="flex-1 bg-ink px-3 py-2 text-sm outline-none font-mono placeholder:text-dim" />
                <button type="submit" className="bg-neon text-ink px-4 font-mono text-xs font-bold hover:bg-neon/90 cursor-pointer">subscribe</button>
              </div>
              {err && <div className="mt-1.5 font-mono text-[11px] text-crit">{err}</div>}
            </form>
          )}
        </div>
        <div>
          <div className="font-mono text-[11px] text-dim tracking-widest mb-3">SECTIONS</div>
          <ul className="space-y-2 text-sm">{(Object.keys(CATEGORIES) as Category[]).map(c => <li key={c}><Link to={`/blog/${c}`} className="text-dim hover:text-neon">{CATEGORIES[c].label}</Link></li>)}</ul>
        </div>
        <div>
          <div className="font-mono text-[11px] text-dim tracking-widest mb-3">COMMUNITY</div>
          <ul className="space-y-2 text-sm text-dim">
            <li><Link to="/teach" className="hover:text-neon">Write for us</Link></li>
            <li><Link to="/academy" className="hover:text-neon">Free Academy</Link></li>
            <li><a className="hover:text-neon" href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS feed</a></li>
            <li><Link to="/about" className="hover:text-neon">Responsible disclosure</Link></li>
            <li><a className="hover:text-neon" href="mailto:ITHelp@hackersarena.space">ITHelp@hackersarena.space</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center font-mono text-[11px] text-dim">© 2026 Hackers Arena · hackersarena.space · content licensed CC BY-SA 4.0 · hack the planet, ethically</div>
    </footer>
  )
}

/* ============================= HERO ============================= */
const LINES = ['$ whoami', 'guest@hackers-arena', '$ cat mission.txt', 'Open knowledge for defenders, hunters & builders.', '$ ./start --learn --hunt --teach']
function TerminalHero() {
  const [n, setN] = useState(0)
  useEffect(() => { const t = setInterval(() => setN(v => (v < LINES.length ? v + 1 : v)), 700); return () => clearInterval(t) }, [])
  return (
    <section className="relative overflow-hidden border-b border-line bg-grid">
      <div className="absolute inset-0 scanlines pointer-events-none opacity-40" />
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center relative">
        <div>
          <div className="font-mono text-[12px] text-neon tracking-[0.3em] mb-4">// OPEN CYBERSEC + AI BLOG</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05]">Learn to break it.<br /><span className="text-neon text-glow">Then defend it.</span></h1>
          <p className="mt-6 text-dim max-w-md">News, bug-bounty writeups, study material, and hands-on teaching — written by the community, free for everyone.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/learn" className="bg-neon text-ink font-mono text-sm font-bold px-5 py-3 rounded hover:bg-neon/90 flex items-center gap-2">start learning <I.arrow className="w-4 h-4" /></Link>
            <Link to="/writeups" className="border border-line px-5 py-3 rounded font-mono text-sm hover:border-neon/50">read writeups</Link>
          </div>
        </div>
        <div className="border border-line bg-[#080c0d] rounded glow font-mono text-sm">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line">
            <span className="w-2.5 h-2.5 rounded-full bg-crit/70" /><span className="w-2.5 h-2.5 rounded-full bg-amber/70" /><span className="w-2.5 h-2.5 rounded-full bg-neon/70" />
            <span className="ml-2 text-[11px] text-dim">bash — 80×24</span>
          </div>
          <div className="p-5 space-y-1.5 min-h-[220px]">
            {LINES.slice(0, n).map((l, i) => (
              <div key={i} className={l.startsWith('$') ? 'text-fg' : 'text-neon'}>
                {l.startsWith('$') ? <><span className="text-dim">$</span>{l.slice(1)}</> : l}
              </div>
            ))}
            {n >= LINES.length && <span className="text-neon blink">█</span>}
          </div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="border-b border-line bg-panel overflow-hidden">
      <div className="flex whitespace-nowrap py-2.5 marquee">
        {items.map((t, i) => <span key={i} className="font-mono text-[12px] text-dim mx-6 flex items-center gap-2"><span className="text-crit">●</span>{t}</span>)}
      </div>
    </div>
  )
}

/* ============================= HOME ============================= */
function Home() {
  const featured = POSTS.find(p => p.featured)!
  const latest = POSTS.filter(p => !p.featured).slice(0, 6)
  return (
    <>
      <TerminalHero />
      <Ticker />
      <div className="mx-auto max-w-6xl px-5">
        {/* featured */}
        <section className="py-16">
          <Link to={`/post/${featured.slug}`} className="group grid md:grid-cols-2 gap-8 border border-line bg-panel hover:bg-panel2 transition-colors overflow-hidden rounded">
            <div className="relative aspect-[16/10] md:aspect-auto bg-panel2 overflow-hidden">
              <img src={img(featured.img, 900, 600)} alt={featured.title} className="w-full h-full object-cover duotone group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-panel/60 md:to-panel" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4"><span className="font-mono text-[11px] text-amber tracking-widest">★ FEATURED</span><CategoryBadge c={featured.category} /></div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight group-hover:text-neon transition-colors">{featured.title}</h2>
              <p className="mt-4 text-dim">{featured.excerpt}</p>
              <div className="mt-6 font-mono text-[12px] text-dim flex items-center gap-4"><span>{featured.author}</span><span className="flex items-center gap-1"><I.clock className="w-3.5 h-3.5" />{featured.read}m read</span></div>
            </div>
          </Link>
        </section>

        {/* categories */}
        <section className="pb-16">
          <SectionHead code="// EXPLORE" title="Five ways to dig in" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {(Object.keys(CATEGORIES) as Category[]).map(c => (
              <Link key={c} to={`/blog/${c}`} className="group border border-line bg-panel hover:bg-panel2 hover:border-neon/40 transition-all p-5 rounded">
                <div className={`font-mono text-[11px] tracking-widest ${CATEGORIES[c].color}`}>[{CATEGORIES[c].code}]</div>
                <div className="font-display text-lg mt-2 group-hover:text-neon transition-colors">{CATEGORIES[c].label}</div>
                <p className="mt-2 text-[13px] text-dim">{CATEGORIES[c].blurb}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* academy */}
        <section className="pb-16">
          <SectionHead code="// THE ACADEMY" title="Free courses, zero to hero" cta={<Link to="/academy" className="font-mono text-[13px] text-neon hover:underline flex items-center gap-1">all courses <I.arrow className="w-4 h-4" /></Link>} />
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {COURSES.map(c => (
              <Link key={c.id} to={`/academy/${c.id}`} className="group border border-line rounded-lg overflow-hidden bg-panel hover:bg-panel2 transition-colors flex flex-col">
                <div className="relative aspect-[16/9] bg-panel2 overflow-hidden">
                  <img src={c.cover} alt={c.title} className="w-full h-full object-cover duotone group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
                  <div className="absolute top-3 left-3 w-11 h-11 rounded-lg border flex items-center justify-center backdrop-blur" style={{ borderColor: c.color + '66', color: c.color, background: '#0c1114cc' }}><Icon n={c.icon} className="w-6 h-6" /></div>
                  <span className="absolute top-3 right-3 font-mono text-[10px] tracking-widest px-2 py-1 rounded border backdrop-blur" style={{ borderColor: c.color + '66', color: c.color, background: '#0c1114cc' }}>{c.level.toUpperCase()}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-xl group-hover:text-neon transition-colors">{c.title}</h3>
                  <p className="text-sm text-dim mt-2 flex-1">{c.tagline}</p>
                  <div className="mt-4 font-mono text-[12px] text-dim group-hover:text-neon flex items-center gap-1">start learning <I.arrow className="w-3.5 h-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* latest */}
        <section className="pb-16">
          <SectionHead code="// LATEST" title="Fresh from the terminal" cta={<Link to="/blog" className="font-mono text-[13px] text-neon hover:underline flex items-center gap-1">all posts <I.arrow className="w-4 h-4" /></Link>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{latest.map(p => <PostCard key={p.slug} p={p} />)}</div>
        </section>

        {/* learning strip */}
        <section className="pb-16">
          <SectionHead code="// PATHS" title="Structured learning tracks" cta={<Link to="/learn" className="font-mono text-[13px] text-neon hover:underline flex items-center gap-1">enter dojo <I.arrow className="w-4 h-4" /></Link>} />
          <div className="grid md:grid-cols-3 gap-6">
            {TRACKS.map(t => (
              <Link key={t.id} to="/learn" className="group flex items-center gap-5 border border-line bg-panel hover:bg-panel2 p-5 rounded transition-colors">
                <Ring value={t.progress} color={t.color} />
                <div><div className="font-display text-lg group-hover:text-neon transition-colors">{t.title}</div><div className="font-mono text-[12px] text-dim mt-1">{t.level}</div></div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

/* ============================= BLOG LIST ============================= */
function Blog({ category }: { category?: Category }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState<Category | 'all'>(category ?? 'all')
  useEffect(() => setActive(category ?? 'all'), [category])
  const list = useMemo(() => POSTS.filter(p => (active === 'all' || p.category === active) && (p.title + p.excerpt + p.tags.join(' ')).toLowerCase().includes(q.toLowerCase())), [active, q])
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="font-mono text-[11px] text-neon tracking-[0.3em]">// ARCHIVE</div>
      <h1 className="font-display text-4xl mt-2">The Blog</h1>
      <div className="mt-8 flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div className="flex flex-wrap gap-2 font-mono text-[12px]">
          <button onClick={() => go('/blog')} className={`px-3 py-1.5 rounded border ${active === 'all' ? 'border-neon text-neon' : 'border-line text-dim hover:text-fg'}`}>all</button>
          {(Object.keys(CATEGORIES) as Category[]).map(c => (
            <button key={c} onClick={() => go(`/blog/${c}`)} className={`px-3 py-1.5 rounded border ${active === c ? 'border-neon text-neon' : 'border-line text-dim hover:text-fg'}`}>{CATEGORIES[c].label}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 border border-line rounded px-3 py-1.5 md:w-64">
          <I.search className="w-4 h-4 text-dim" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="filter…" className="flex-1 bg-transparent outline-none font-mono text-[13px] placeholder:text-dim" />
        </div>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{list.map(p => <PostCard key={p.slug} p={p} />)}</div>
      {list.length === 0 && <div className="py-20 text-center font-mono text-dim">// no results</div>}
    </div>
  )
}

/* ============================= POST ============================= */
function ReadingBar() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const on = () => { const h = document.documentElement; setW(Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100)) }
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  return <div className="fixed top-16 left-0 h-0.5 bg-neon z-30 text-glow pointer-events-none" style={{ width: w + '%' }} />
}
function PostPage({ slug }: { slug: string }) {
  const p = POSTS.find(x => x.slug === slug)
  if (!p) return <NotFound />
  const body = p.body ?? [{ t: 'p' as const, v: p.excerpt }, { t: 'p' as const, v: 'Full writeup coming soon. This is a community post — want to contribute the details? Head to the Teach page.' }]
  const headings = body.filter(b => b.t === 'h') as { t: 'h'; v: string }[]
  const related = POSTS.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3)
  return (
    <>
      <ReadingBar />
      <article className="mx-auto max-w-6xl px-5 py-12">
        <Link to="/blog" className="font-mono text-[12px] text-dim hover:text-neon">← back to blog</Link>
        <div className="mt-6 flex items-center gap-3">
          <CategoryBadge c={p.category} />
          {p.severity && <SeverityBadge s={p.severity} cvss={p.cvss} />}
          {p.difficulty && <span className="font-mono text-[11px] text-dim border border-line rounded px-2 py-0.5">{p.difficulty}</span>}
        </div>
        <h1 className="font-display text-3xl md:text-5xl leading-tight mt-4 max-w-3xl">{p.title}</h1>
        <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-[12px] text-dim">
          <span className="text-fg">{p.author}</span><span>{new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="flex items-center gap-1"><I.clock className="w-3.5 h-3.5" />{p.read}m</span>
          {p.bounty && <span className="text-neon">bounty {p.bounty}</span>}
        </div>
        <div className="mt-8 relative aspect-[21/9] overflow-hidden rounded border border-line bg-panel2">
          <img src={img(p.img, 1400, 600)} alt={p.title} className="w-full h-full object-cover duotone" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        </div>

        <div className="mt-12 grid lg:grid-cols-[1fr_220px] gap-12">
          <div className="prose-body max-w-2xl">
            {body.map((b, i) => {
              if (b.t === 'h') return <h2 key={i} id={`s${i}`} className="font-display text-2xl mt-10 mb-3 scroll-mt-24">{b.v}</h2>
              if (b.t === 'p') return <p key={i} className="text-[15px] leading-7 text-fg/90 my-4">{b.v}</p>
              if (b.t === 'code') return <CodeBlock key={i} code={b.v} lang={b.lang} />
              return <div key={i} className={`my-6 border-l-2 pl-4 py-3 pr-4 rounded-r ${b.kind === 'warn' ? 'border-crit bg-crit/5' : 'border-neon bg-neon/5'}`}>
                <div className={`font-mono text-[11px] tracking-widest mb-1 ${b.kind === 'warn' ? 'text-crit' : 'text-neon'}`}>{b.kind === 'warn' ? '⚠ CAUTION' : '✓ TIP'}</div>
                <p className="text-sm text-fg/90">{b.v}</p>
              </div>
            })}
            <div className="mt-8 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="font-mono text-[11px] text-dim border border-line rounded px-2 py-0.5">#{t}</span>)}</div>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="font-mono text-[11px] text-dim tracking-widest mb-3">// ON THIS PAGE</div>
              <ul className="space-y-2 text-sm border-l border-line">
                {headings.map((h) => { const idx = body.indexOf(h); return <li key={idx}><button type="button" onClick={() => document.getElementById(`s${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="block w-full text-left pl-3 -ml-px border-l border-transparent hover:border-neon text-dim hover:text-neon transition-colors cursor-pointer">{h.v}</button></li> })}
                {headings.length === 0 && <li className="pl-3 text-dim text-[13px]">—</li>}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-4">
          <SectionHead code="// RELATED" title="Keep reading" />
          <div className="grid sm:grid-cols-3 gap-6">{related.map(r => <PostCard key={r.slug} p={r} />)}</div>
        </section>
      )}
    </>
  )
}

/* ============================= WRITEUPS ============================= */
function Writeups() {
  const w = POSTS.filter(p => p.category === 'writeups')
  const totalBounty = w.reduce((sum, p) => sum + (p.bounty ? Number(p.bounty.replace(/[^0-9.]/g, '')) : 0), 0)
  const stats = [
    { k: 'Reports', v: w.length + '' },
    { k: 'Total bounty', v: `$${(totalBounty / 1000).toFixed(1)}k` },
    { k: 'Avg CVSS', v: (w.reduce((a, b) => a + (b.cvss ?? 0), 0) / w.length).toFixed(1) },
    { k: 'Critical', v: w.filter(p => p.severity === 'Critical').length + '' },
  ]
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="font-mono text-[11px] text-crit tracking-[0.3em]">// BUG HUNT BOARD</div>
      <h1 className="font-display text-4xl mt-2 flex items-center gap-3"><I.bug className="w-8 h-8 text-crit" /> Writeups</h1>
      <p className="mt-3 text-dim max-w-xl">Real bounty submissions, reproduced step by step. Learn the recon, the pivot, and the impact.</p>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(s => <div key={s.k} className="border border-line bg-panel p-5 rounded"><div className="font-display text-3xl text-neon text-glow">{s.v}</div><div className="font-mono text-[11px] text-dim tracking-widest mt-1">{s.k.toUpperCase()}</div></div>)}
      </div>
      <div className="mt-10 border border-line rounded overflow-hidden">
        {w.map((p, i) => (
          <Link key={p.slug} to={`/post/${p.slug}`} className="group grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-4 items-center px-5 py-4 border-b border-line last:border-0 hover:bg-panel2 transition-colors">
            <div className="font-mono text-dim text-sm w-8">{String(i + 1).padStart(2, '0')}</div>
            <div>
              <div className="font-display text-lg group-hover:text-neon transition-colors">{p.title}</div>
              <div className="font-mono text-[12px] text-dim mt-1">{p.target} · {p.author} · {new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</div>
            </div>
            <div className="flex items-center gap-3">{p.severity && <SeverityBadge s={p.severity} cvss={p.cvss} />}<span className="font-mono text-neon text-sm w-16 text-right">{p.bounty}</span></div>
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ============================= LEARN ============================= */
function Learn() {
  const [open, setOpen] = useState<string | null>(TRACKS[0].id)
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('nullroot.tracks.v1')
      if (saved) return JSON.parse(saved)
    } catch {}
    // Seed initial checked lessons to match default track progress feel
    return {
      'web::Requests, cookies, sessions': true,
      'web::Same-origin policy': true,
      'web::Intro to Burp Suite': true,
      'web::SQLi fundamentals': true,
      'web::IDOR / BOLA': true,
      'ai::Tokens & context': true,
      'net::nmap mastery': true,
      'net::SMB & LDAP enum': true,
    }
  })

  const toggleLesson = (trackId: string, lesson: string) => {
    const k = `${trackId}::${lesson}`
    setChecked(prev => {
      const next = { ...prev, [k]: !prev[k] }
      try { localStorage.setItem('nullroot.tracks.v1', JSON.stringify(next)) } catch {}
      return next
    })
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="font-mono text-[11px] text-neon tracking-[0.3em]">// THE DOJO</div>
      <h1 className="font-display text-4xl mt-2">Study Materials & Tracks</h1>
      <p className="mt-3 text-dim max-w-xl">Structured paths, notes, and printable cheat sheets. Click any topic to mark it complete — progress saves locally.</p>

      <div className="mt-10 space-y-4">
        {TRACKS.map(t => {
          const allLessons = t.modules.flatMap(m => m.lessons)
          const doneCount = allLessons.filter(l => checked[`${t.id}::${l}`]).length
          const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : t.progress
          return (
            <div key={t.id} className="border border-line rounded overflow-hidden bg-panel">
              <button type="button" onClick={() => setOpen(o => o === t.id ? null : t.id)} className="w-full flex items-center gap-5 p-5 hover:bg-panel2 transition-colors text-left cursor-pointer">
                <Ring value={pct} color={t.color} size={56} />
                <div className="flex-1"><div className="font-display text-xl">{t.title}</div><div className="font-mono text-[12px] text-dim mt-1">{t.level} · {doneCount}/{allLessons.length} topics · {t.modules.length} modules</div></div>
                <I.chevron className={`w-5 h-5 text-dim transition-transform ${open === t.id ? 'rotate-180' : ''}`} />
              </button>
              {open === t.id && (
                <div className="border-t border-line p-5 grid md:grid-cols-3 gap-5">
                  {t.modules.map(m => (
                    <div key={m.name} className="border border-line rounded p-4 bg-ink">
                      <div className="font-mono text-[12px] text-neon tracking-widest">{m.name}</div>
                      <ul className="mt-3 space-y-2">
                        {m.lessons.map(l => {
                          const isDone = !!checked[`${t.id}::${l}`]
                          return (
                            <li key={l}>
                              <button type="button" onClick={() => toggleLesson(t.id, l)} className={`w-full flex items-start gap-2 text-left text-sm transition-colors cursor-pointer ${isDone ? 'text-fg' : 'text-dim hover:text-fg'}`}>
                                <span className={`w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ${isDone ? 'border-neon bg-neon/15 text-neon' : 'border-line text-transparent'}`}>
                                  <I.check className="w-3 h-3" />
                                </span>
                                <span className={isDone ? 'line-through decoration-neon/40' : ''}>{l}</span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-14">
        <SectionHead code="// CHEAT SHEETS" title="Copy-paste arsenal" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{CHEATS.map(c => <CodeBlock key={c.title} lang={c.title} code={c.cmd} />)}</div>
      </div>

      <div className="mt-8">
        <SectionHead code="// NOTES" title="Latest study posts" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{POSTS.filter(p => p.category === 'study').map(p => <PostCard key={p.slug} p={p} />)}</div>
      </div>
    </div>
  )
}

/* ============================= TEACH ============================= */
function Teach() {
  const [reserved, setReserved] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('nullroot.sessions.v1') || '{}') } catch { return {} }
  })
  const [showSubmit, setShowSubmit] = useState(false)
  const [draft, setDraft] = useState({ title: '', category: 'writeups', author: '', content: '' })
  const [submitted, setSubmitted] = useState(false)

  const toggleReserve = (title: string) => {
    setReserved(prev => {
      const next = { ...prev, [title]: !prev[title] }
      try { localStorage.setItem('nullroot.sessions.v1', JSON.stringify(next)) } catch {}
      return next
    })
  }

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.title.trim() || !draft.content.trim()) return
    const subject = encodeURIComponent(`[Hackers Arena submission] [${draft.category.toUpperCase()}] ${draft.title}`)
    const body = encodeURIComponent(`Author: ${draft.author || 'Anonymous'}\nCategory: ${draft.category}\n\n${draft.content}`)
    window.location.href = `mailto:ITHelp@hackersarena.space?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="font-mono text-[11px] text-neon tracking-[0.3em]">// TEACH & CONTRIBUTE</div>
      <h1 className="font-display text-4xl mt-2 flex items-center gap-3"><I.book className="w-8 h-8 text-neon" /> Teach the next hacker</h1>
      <p className="mt-3 text-dim max-w-xl">Live sessions, workshops, and open tutorials. Anyone can lead — knowledge grows when it's shared.</p>

      <div className="mt-12">
        <SectionHead code="// UPCOMING" title="Live sessions & workshops" />
        <div className="grid sm:grid-cols-2 gap-5">
          {SESSIONS.map(s => {
            const isRes = !!reserved[s.title]
            return (
              <div key={s.title} className={`border bg-panel rounded p-5 flex gap-5 transition-colors ${isRes ? 'border-neon/60' : 'border-line hover:border-neon/40'}`}>
                <div className="text-center shrink-0"><div className="font-display text-2xl text-neon">{s.date.split(' ')[1]}</div><div className="font-mono text-[11px] text-dim tracking-widest">{s.date.split(' ')[0]}</div></div>
                <div className="flex-1">
                  <div className="font-mono text-[11px] text-amber tracking-widest">{s.mode.toUpperCase()}</div>
                  <div className="font-display text-lg mt-1">{s.title}</div>
                  <div className="font-mono text-[12px] text-dim mt-2 flex justify-between"><span>with {s.host}</span><span>{s.seats - (isRes ? 1 : 0)} seats</span></div>
                  <button type="button" onClick={() => toggleReserve(s.title)} className={`mt-3 w-full border rounded py-2 font-mono text-[12px] transition-colors cursor-pointer ${isRes ? 'border-neon bg-neon/10 text-neon' : 'border-line hover:border-neon hover:text-neon'}`}>
                    {isRes ? '✓ seat reserved (cancel)' : 'reserve seat'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-14 border border-neon/40 bg-neon/5 rounded p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative">
          <div className="font-mono text-[12px] text-neon tracking-[0.3em]">// OPEN CONTRIBUTION</div>
          <h2 className="font-display text-3xl md:text-4xl mt-3">Write for Hackers Arena</h2>
          <p className="mt-4 text-dim max-w-lg mx-auto">Got a writeup, a lesson, or a threat analysis? Submit it. We review for accuracy, not for clout. All content stays open and CC-licensed.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => { setShowSubmit(s => !s); setSubmitted(false) }} className="bg-neon text-ink font-mono text-sm font-bold px-6 py-3 rounded hover:bg-neon/90 cursor-pointer">
              {showSubmit ? 'close editor' : 'submit a post'}
            </button>
            <Link to="/about" className="border border-line px-6 py-3 rounded font-mono text-sm hover:border-neon/50">contributor guide</Link>
          </div>
        </div>
      </div>

      {showSubmit && (
        <form onSubmit={handleDraftSubmit} className="mt-6 border border-line bg-panel rounded p-6 max-w-2xl mx-auto space-y-4">
          <div className="font-mono text-[11px] text-neon tracking-widest">// SUBMIT DRAFT → ITHelp@hackersarena.space</div>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="Post title" className="bg-ink border border-line rounded px-3 py-2 text-sm font-mono outline-none focus:border-neon" />
            <select value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })} className="bg-ink border border-line rounded px-3 py-2 text-sm font-mono outline-none focus:border-neon">
              {(Object.keys(CATEGORIES) as Category[]).map(c => <option key={c} value={c}>{CATEGORIES[c].label}</option>)}
            </select>
          </div>
          <input value={draft.author} onChange={e => setDraft({ ...draft, author: e.target.value })} placeholder="Handle / Author name" className="w-full bg-ink border border-line rounded px-3 py-2 text-sm font-mono outline-none focus:border-neon" />
          <textarea required rows={5} value={draft.content} onChange={e => setDraft({ ...draft, content: e.target.value })} placeholder="Markdown writeup, PoC notes, or outline..." className="w-full bg-ink border border-line rounded px-3 py-2 text-sm font-mono outline-none focus:border-neon" />
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-dim">{submitted ? '✓ email client opened — thank you!' : 'Sends via email to ITHelp@hackersarena.space'}</span>
            <button type="submit" className="bg-neon text-ink font-mono text-xs font-bold px-5 py-2.5 rounded hover:bg-neon/90 cursor-pointer">send submission</button>
          </div>
        </form>
      )}

      <div className="mt-12">
        <SectionHead code="// TUTORIALS" title="Community tutorials" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{POSTS.filter(p => p.category === 'teach').map(p => <PostCard key={p.slug} p={p} />)}</div>
      </div>
    </div>
  )
}

/* ============================= ABOUT + 404 ============================= */
function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <div className="font-mono text-[11px] text-neon tracking-[0.3em]">// README.md</div>
      <h1 className="font-display text-4xl mt-2">About Hackers Arena</h1>
      <div className="mt-6 space-y-4 text-fg/90 leading-7">
        <p>Hackers Arena is an <span className="text-neon">open, non-commercial blog</span> for the security and AI community. We publish breaking cyber news, deep bug-bounty writeups, study material, and hands-on teaching — all free, all open-licensed.</p>
        <p>No paywalls. No gatekeeping. Every article is written and reviewed by practitioners: hunters, defenders, researchers, and educators.</p>
      </div>
      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        {[['12k+', 'readers/mo'], ['48', 'contributors'], ['CC BY-SA', 'license']].map(([a, b]) => (
          <div key={b} className="border border-line bg-panel rounded p-5"><div className="font-display text-2xl text-neon">{a}</div><div className="font-mono text-[11px] text-dim tracking-widest mt-1">{b.toUpperCase()}</div></div>
        ))}
      </div>
      <div className="mt-8 border border-line bg-panel rounded p-6">
        <div className="font-mono text-[11px] text-cyan tracking-widest mb-2">// CONTACT & RESPONSIBLE DISCLOSURE</div>
        <p className="text-sm text-dim leading-6">Found a security issue on hackersarena.space, want to submit a writeup, or need support? Reach our team directly at <a href="mailto:ITHelp@hackersarena.space" className="text-neon hover:underline font-mono">ITHelp@hackersarena.space</a>.</p>
      </div>
      <div className="mt-8 border-l-2 border-neon bg-neon/5 pl-4 py-3 rounded-r"><p className="font-mono text-sm text-fg/90">Everything here is for authorized testing and education only. Hack the planet — ethically.</p></div>
    </div>
  )
}
function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-28 text-center">
      <div className="font-mono text-neon text-7xl text-glow">404</div>
      <div className="font-mono text-dim mt-4">$ cat /var/www/page → No such file or directory</div>
      <Link to="/" className="inline-block mt-8 bg-neon text-ink font-mono text-sm font-bold px-6 py-3 rounded hover:bg-neon/90">cd ~/</Link>
    </div>
  )
}

/* ============================= ROOT ============================= */
export default function App() {
  const path = useRoute()
  const [search, setSearch] = useState(false)
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(s => !s) }; if (e.key === 'Escape') setSearch(false) }
    window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on)
  }, [])

  const seg = path.split('/').filter(Boolean)
  let page: React.ReactNode
  if (path === '/' || path === '') page = <Home />
  else if (seg[0] === 'academy' && seg[1] && seg[2]) page = <LessonPage courseId={seg[1]} lessonId={seg[2]} />
  else if (seg[0] === 'academy' && seg[1]) page = <CoursePage id={seg[1]} />
  else if (seg[0] === 'academy') page = <Academy />
  else if (seg[0] === 'reports') page = <Reports />
  else if (seg[0] === 'blog') page = <Blog category={seg[1] as Category | undefined} />
  else if (seg[0] === 'post' && seg[1]) page = <PostPage slug={seg[1]} />
  else if (seg[0] === 'writeups') page = <Writeups />
  else if (seg[0] === 'learn') page = <Learn />
  else if (seg[0] === 'teach') page = <Teach />
  else if (seg[0] === 'about') page = <About />
  else page = <NotFound />

  return (
    <div className="min-h-screen flex flex-col bg-ink text-fg">
      <Navbar onSearch={() => setSearch(true)} />
      <main className="flex-1">{page}</main>
      <Footer />
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </div>
  )
}
