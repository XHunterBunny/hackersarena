import type { JSX } from 'react'
/* Animated inline SVG "visuals" keyed by id + a lightweight icon set.
   Everything is vector so it stays crisp, themeable, and dependency-free. */

const NEON = '#39ff88', CYAN = '#37d6ff', AMBER = '#ffb547', CRIT = '#ff4d6d', DIM = '#7f948e', LINE = '#1c2a2f'

const box = (x: number, y: number, w: number, h: number, c: string, label: string, fill = '#0c1114') => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={c} strokeWidth="1.5" />
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{label}</text>
  </g>
)
const flow = (x1: number, y1: number, x2: number, y2: number, c: string, delay = 0) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={LINE} strokeWidth="1.5" />
    <circle r="3.5" fill={c}>
      <animateMotion dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" path={`M${x1},${y1} L${x2},${y2}`} />
    </circle>
  </g>
)
const Frame = ({ children, vb = '0 0 640 300' }: { children: React.ReactNode; vb?: string }) => (
  <svg viewBox={vb} className="w-full h-auto" role="img">{children}</svg>
)

export const VISUALS: Record<string, () => JSX.Element> = {
  'cia-triad': () => (
    <Frame vb="0 0 400 340">
      <polygon points="200,30 360,300 40,300" fill="none" stroke={LINE} strokeWidth="1.5" />
      {[['Confidentiality', 200, 70, NEON], ['Integrity', 320, 270, CYAN], ['Availability', 80, 270, AMBER]].map(([t, x, y, c], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="26" fill="#0c1114" stroke={c as string} strokeWidth="2">
            <animate attributeName="r" values="24;28;24" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
          <text x={x as number} y={(y as number) + (i === 0 ? -38 : 46)} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={c as string}>{t}</text>
        </g>
      ))}
      <text x="200" y="215" textAnchor="middle" fontFamily="Chakra Petch" fontSize="16" fill="#d8e6e1">CIA TRIAD</text>
    </Frame>
  ),
  'proxy-intercept': () => (
    <Frame>
      {box(20, 120, 120, 60, CYAN, 'Browser')}
      {box(260, 120, 120, 60, NEON, 'Burp Proxy')}
      {box(500, 120, 120, 60, AMBER, 'Server')}
      {flow(140, 150, 260, 150, CYAN, 0)}
      {flow(380, 150, 500, 150, NEON, 0.6)}
      {flow(500, 165, 380, 165, AMBER, 1.2)}
      {flow(260, 165, 140, 165, CYAN, 1.8)}
      <text x="320" y="105" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>intercept · modify · replay</text>
      <text x="320" y="230" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={NEON}>127.0.0.1:8080</text>
    </Frame>
  ),
  'http-anatomy': () => (
    <Frame vb="0 0 640 320">
      <rect x="40" y="30" width="560" height="260" rx="8" fill="#080c0d" stroke={LINE} />
      {[['GET /account?id=1337 HTTP/2', NEON], ['Host: target.tld', CYAN], ['Cookie: session=eyJhb...', AMBER], ['User-Agent: Mozilla/5.0', DIM], ['', DIM], ['{ "balance": 4200 }', NEON]].map(([t, c], i) => (
        <text key={i} x="64" y={72 + i * 34} fontFamily="JetBrains Mono, monospace" fontSize="14" fill={c as string}>{t as string}</text>
      ))}
      <rect x="56" y="56" width="230" height="22" fill="none" stroke={NEON} strokeDasharray="4 3">
        <animate attributeName="stroke-opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
      </rect>
    </Frame>
  ),
  'xss-flow': () => (
    <Frame>
      {box(20, 40, 130, 50, CRIT, 'Attacker')}
      {box(255, 40, 130, 50, AMBER, 'Vuln Site')}
      {box(255, 210, 130, 50, CYAN, 'DB / Store')}
      {box(490, 125, 130, 50, NEON, 'Victim')}
      {flow(150, 65, 255, 65, CRIT, 0)}
      {flow(320, 90, 320, 210, AMBER, 0.7)}
      {flow(385, 235, 490, 150, CYAN, 1.4)}
      <text x="200" y="35" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>&lt;script&gt;…</text>
      <text x="430" y="190" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={NEON}>steal cookie</text>
    </Frame>
  ),
  'sqli-flow': () => (
    <Frame vb="0 0 640 260">
      {box(20, 100, 140, 55, CYAN, "' OR 1=1 --")}
      {box(250, 100, 140, 55, AMBER, 'App Query')}
      {box(480, 100, 140, 55, CRIT, 'Database')}
      {flow(160, 127, 250, 127, CYAN)}
      {flow(390, 127, 480, 127, AMBER, 0.8)}
      <text x="320" y="90" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>SELECT * FROM users WHERE id='INPUT'</text>
      <text x="550" y="185" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={CRIT}>full dump ⚠</text>
    </Frame>
  ),
  'idor-flow': () => (
    <Frame vb="0 0 640 260">
      {box(40, 40, 200, 50, NEON, 'GET /invoice/1001')}
      {box(40, 150, 200, 50, CRIT, 'GET /invoice/1002')}
      {box(400, 95, 200, 60, AMBER, 'Server (no authz)')}
      {flow(240, 65, 400, 115, NEON)}
      {flow(240, 175, 400, 135, CRIT, 0.9)}
      <text x="140" y="115" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>↑ change the id</text>
      <text x="500" y="185" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>returns other users' data</text>
    </Frame>
  ),
  'ssrf-flow': () => (
    <Frame>
      {box(20, 120, 130, 55, CRIT, 'Attacker')}
      {box(250, 120, 140, 55, AMBER, 'App Server')}
      {box(490, 40, 130, 50, CYAN, 'Metadata')}
      {box(490, 200, 130, 50, NEON, 'Internal')}
      {flow(150, 147, 250, 147, CRIT)}
      {flow(390, 135, 490, 70, AMBER, 0.7)}
      {flow(390, 160, 490, 220, AMBER, 1.1)}
      <text x="200" y="110" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>url=169.254.169.254</text>
    </Frame>
  ),
  'recon-funnel': () => (
    <Frame vb="0 0 460 320">
      {[['Domains', 20, NEON, 400], ['Subdomains', 70, CYAN, 320], ['Live Hosts', 120, AMBER, 240], ['Endpoints', 170, AMBER, 170], ['Params', 220, CRIT, 110], ['Bugs 🐛', 270, CRIT, 60]].map(([t, y, c, w], i) => (
        <g key={i}>
          <rect x={(460 - (w as number)) / 2} y={y as number} width={w as number} height="38" rx="4" fill="#0c1114" stroke={c as string} strokeWidth="1.5">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2.5s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </rect>
          <text x="230" y={(y as number) + 24} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#d8e6e1">{t as string}</text>
        </g>
      ))}
    </Frame>
  ),
  'kill-chain': () => (
    <Frame vb="0 0 700 140">
      {['Recon', 'Weaponize', 'Deliver', 'Exploit', 'Install', 'C2', 'Actions'].map((s, i) => (
        <g key={i}>
          <rect x={12 + i * 98} y="45" width="86" height="50" rx="6" fill="#0c1114" stroke={i < 3 ? CYAN : i < 5 ? AMBER : CRIT} strokeWidth="1.5" />
          <text x={55 + i * 98} y="75" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#d8e6e1">{s}</text>
          {i < 6 && <line x1={98 + i * 98} y1="70" x2={110 + i * 98} y2="70" stroke={DIM} strokeWidth="1.5" markerEnd="url(#ar)" />}
        </g>
      ))}
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill={DIM} /></marker></defs>
    </Frame>
  ),
  'burp-workflow': () => (
    <Frame vb="0 0 640 300">
      {[['Target', 60, NEON], ['Proxy', 180, CYAN], ['Repeater', 300, AMBER], ['Intruder', 420, CRIT], ['Report', 540, NEON]].map(([t, x, c], i) => (
        <g key={i}>
          <circle cx={x as number} cy="90" r="40" fill="#0c1114" stroke={c as string} strokeWidth="2" />
          <text x={x as number} y="95" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={c as string}>{t as string}</text>
          {i < 4 && flow((x as number) + 40, 90, (x as number) + 80, 90, DIM, i * 0.4)}
        </g>
      ))}
      <text x="320" y="200" textAnchor="middle" fontFamily="Chakra Petch" fontSize="15" fill={DIM}>the daily testing loop</text>
    </Frame>
  ),
  'intruder-positions': () => (
    <Frame vb="0 0 640 260">
      <rect x="40" y="30" width="560" height="200" rx="8" fill="#080c0d" stroke={LINE} />
      <text x="64" y="70" fontFamily="JetBrains Mono, monospace" fontSize="14" fill={NEON}>POST /login HTTP/2</text>
      <text x="64" y="104" fontFamily="JetBrains Mono, monospace" fontSize="14" fill={CYAN}>Host: target.tld</text>
      <text x="64" y="150" fontFamily="JetBrains Mono, monospace" fontSize="14" fill="#d8e6e1">user=admin&amp;pass=</text>
      <g>
        <rect x="215" y="134" width="70" height="22" fill={AMBER} opacity="0.25" stroke={AMBER}>
          <animate attributeName="opacity" values="0.15;0.4;0.15" dur="1.6s" repeatCount="indefinite" />
        </rect>
        <text x="250" y="150" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="14" fill={AMBER}>§FUZZ§</text>
      </g>
      <text x="64" y="200" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>payload set → wordlist · attack type: Sniper</text>
    </Frame>
  ),
  'severity-scale': () => (
    <Frame vb="0 0 640 120">
      {[['Low', CYAN, '0.1'], ['Medium', AMBER, '4.0'], ['High', '#ff8a3d', '7.0'], ['Critical', CRIT, '9.0']].map(([t, c, s], i) => (
        <g key={i}>
          <rect x={30 + i * 150} y="35" width="140" height="44" rx="6" fill={c as string} opacity="0.15" stroke={c as string} strokeWidth="1.5" />
          <text x={100 + i * 150} y="55" textAnchor="middle" fontFamily="Chakra Petch" fontSize="14" fill={c as string}>{t as string}</text>
          <text x={100 + i * 150} y="72" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>CVSS {s as string}+</text>
        </g>
      ))}
    </Frame>
  ),
  'auth-vs-authz': () => (
    <Frame vb="0 0 640 240">
      {box(60, 90, 200, 60, CYAN, 'Authentication')}
      {box(380, 90, 200, 60, NEON, 'Authorization')}
      <text x="160" y="180" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>who are you?</text>
      <text x="480" y="180" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>what can you do?</text>
      {flow(260, 120, 380, 120, AMBER)}
    </Frame>
  ),
  'web-stack': () => (
    <Frame vb="0 0 640 240">
      {box(20, 92, 120, 56, CYAN, 'Browser')}
      {box(260, 92, 120, 56, NEON, 'Web server')}
      {box(500, 30, 120, 56, AMBER, 'Database')}
      {box(500, 154, 120, 56, AMBER, 'File store')}
      {flow(140, 110, 260, 110, CYAN)}
      {flow(260, 130, 140, 130, NEON, 1)}
      {flow(380, 104, 500, 66, AMBER, .4)}
      {flow(380, 136, 500, 176, AMBER, .8)}
      <text x="200" y="84" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>request</text>
      <text x="200" y="160" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>response</text>
    </Frame>
  ),
  'http-verbs': () => (
    <Frame vb="0 0 640 220">
      {[['GET', 'read', NEON], ['POST', 'create', CYAN], ['PUT', 'replace', AMBER], ['DELETE', 'remove', CRIT]].map(([m, d, c], i) => (
        <g key={i}>
          <rect x={20 + i * 155} y="60" width="135" height="100" rx="8" fill="#0c1114" stroke={c as string} strokeWidth="1.5" />
          <text x={87 + i * 155} y="104" textAnchor="middle" fontFamily="Chakra Petch" fontSize="22" fill={c as string}>{m as string}</text>
          <text x={87 + i * 155} y="132" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>{d as string}</text>
          <circle cx={87 + i * 155} cy="60" r="4" fill={c as string}><animate attributeName="opacity" values="1;.2;1" dur="2s" begin={`${i * .4}s`} repeatCount="indefinite" /></circle>
        </g>
      ))}
    </Frame>
  ),
  'fuzz-wordlist': () => (
    <Frame vb="0 0 640 260">
      {['admin', 'backup', 'login', 'old', 'api', 'test'].map((w, i) => (
        <g key={w}>
          <rect x="30" y={24 + i * 36} width="110" height="26" rx="4" fill="#0c1114" stroke={LINE} />
          <text x="85" y={41 + i * 36} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{w}</text>
        </g>
      ))}
      {box(260, 100, 120, 56, CYAN, 'Fuzzer')}
      {flow(140, 130, 260, 128, CYAN)}
      {box(500, 40, 120, 44, NEON, '200 /login')}
      {box(500, 108, 120, 44, AMBER, '301 /admin')}
      {box(500, 176, 120, 44, DIM, '404 /old')}
      {flow(380, 118, 500, 62, NEON, .3)}
      {flow(380, 128, 500, 130, AMBER, .7)}
      {flow(380, 140, 500, 198, DIM, 1.1)}
    </Frame>
  ),
  'deobfuscate': () => (
    <Frame vb="0 0 640 220">
      <rect x="20" y="40" width="240" height="130" rx="8" fill="#0c1114" stroke={CRIT} strokeWidth="1.5" />
      <text x="36" y="72" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={CRIT}>var _0x4a1f=['\x61\x62'];</text>
      <text x="36" y="96" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={CRIT}>{'(function(a,b){while(--b)'}</text>
      <text x="36" y="120" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={CRIT}>{'a.push(a.shift())}(_0x4a1f,0x1e))'}</text>
      <text x="140" y="190" textAnchor="middle" fontFamily="Chakra Petch" fontSize="13" fill={DIM}>OBFUSCATED</text>
      {flow(260, 105, 380, 105, AMBER)}
      <rect x="380" y="40" width="240" height="130" rx="8" fill="#0c1114" stroke={NEON} strokeWidth="1.5" />
      <text x="396" y="72" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={NEON}>function login(user) {'{'}</text>
      <text x="396" y="96" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={NEON}>  fetch('/api/login', ...)</text>
      <text x="396" y="120" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={NEON}>{'}'}</text>
      <text x="500" y="190" textAnchor="middle" fontFamily="Chakra Petch" fontSize="13" fill={DIM}>READABLE</text>
    </Frame>
  ),
  'sqlmap-pipeline': () => (
    <Frame vb="0 0 640 240">
      {[['Request', 20, CYAN], ['Detect', 150, NEON], ['Fingerprint', 280, AMBER], ['Enumerate', 410, NEON], ['Report', 540, CYAN]].map(([t, x, c], i) => (
        <g key={i}>{box(x as number, 92, 90, 50, c as string, t as string)}{i < 4 && flow((x as number) + 90, 117, (x as number) + 130, 117, c as string, i * .35)}</g>
      ))}
      <text x="320" y="190" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>automation speeds up triage — it never replaces scope rules</text>
    </Frame>
  ),
  'upload-pipeline': () => (
    <Frame vb="0 0 640 240">
      {box(20, 92, 100, 52, CYAN, 'File')}
      {box(170, 92, 110, 52, AMBER, 'Validate')}
      {box(330, 92, 110, 52, NEON, 'Rename')}
      {box(490, 40, 130, 52, NEON, 'Isolated store')}
      {box(490, 150, 130, 52, CRIT, 'Web root')}
      {flow(120, 118, 170, 118, CYAN)}{flow(280, 118, 330, 118, AMBER, .4)}
      {flow(440, 108, 490, 66, NEON, .8)}{flow(440, 128, 490, 176, CRIT, 1.2)}
      <text x="555" y="226" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={CRIT}>never serve uploads as code</text>
    </Frame>
  ),
  'brute-lockout': () => (
    <Frame vb="0 0 640 230">
      {box(20, 86, 110, 52, CYAN, 'Attempts')}
      {box(200, 86, 120, 52, AMBER, 'Rate limit')}
      {box(390, 86, 100, 52, CRIT, 'Lockout')}
      {box(530, 86, 90, 52, NEON, 'MFA')}
      {flow(130, 112, 200, 112, CYAN)}{flow(320, 112, 390, 112, AMBER, .5)}{flow(490, 112, 530, 112, NEON, 1)}
      <text x="320" y="190" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>layered controls make guessing expensive</text>
    </Frame>
  ),
  'lfi-traversal': () => (
    <Frame vb="0 0 640 240">
      {box(20, 40, 170, 50, CYAN, '?page=about')}
      {box(20, 150, 170, 50, CRIT, '?page=../../x')}
      {box(250, 92, 130, 56, AMBER, 'include()')}
      {box(450, 40, 160, 50, NEON, '/var/www/pages/')}
      {box(450, 150, 160, 50, CRIT, 'outside the folder')}
      {flow(190, 65, 250, 112, CYAN)}{flow(190, 175, 250, 130, CRIT, .5)}
      {flow(380, 110, 450, 65, NEON, .9)}{flow(380, 130, 450, 175, CRIT, 1.3)}
    </Frame>
  ),
  'api-layers': () => (
    <Frame vb="0 0 640 260">
      {['Gateway: auth + rate limit', 'Service: object ownership', 'Schema: field allow-list', 'Data: least privilege'].map((t, i) => (
        <g key={i}>
          <rect x={60 + i * 20} y={24 + i * 54} width={520 - i * 40} height="44" rx="6" fill="#0c1114" stroke={[NEON, CYAN, AMBER, CRIT][i]} strokeWidth="1.5" />
          <text x="320" y={51 + i * 54} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{t}</text>
          <circle r="3.5" fill={[NEON, CYAN, AMBER, CRIT][i]}><animate attributeName="cx" values={`${80 + i * 20};${560 - i * 20}`} dur="3s" begin={`${i * .3}s`} repeatCount="indefinite" /><animate attributeName="cy" values={`${46 + i * 54}`} dur="3s" repeatCount="indefinite" /></circle>
        </g>
      ))}
    </Frame>
  ),
  'wp-anatomy': () => (
    <Frame vb="0 0 640 240">
      {box(240, 20, 160, 46, NEON, 'WordPress core')}
      {box(40, 130, 150, 46, AMBER, 'Plugins')}
      {box(245, 130, 150, 46, CYAN, 'Themes')}
      {box(450, 130, 150, 46, DIM, 'Users / config')}
      {flow(300, 66, 115, 130, AMBER)}{flow(320, 66, 320, 130, CYAN, .4)}{flow(340, 66, 525, 130, DIM, .8)}
      <text x="320" y="216" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>most real-world issues live in outdated plugins and weak config</text>
    </Frame>
  ),
  'bounty-lifecycle': () => (
    <Frame vb="0 0 640 220">
      {[['Submit', NEON], ['Triage', CYAN], ['Fix', AMBER], ['Bounty', NEON], ['Disclose', CYAN]].map(([t, c], i) => (
        <g key={i}>
          <circle cx={60 + i * 130} cy="100" r="34" fill="#0c1114" stroke={c as string} strokeWidth="1.5" />
          <text x={60 + i * 130} y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{t as string}</text>
          {i < 4 && flow(94 + i * 130, 100, 26 + (i + 1) * 130, 100, c as string, i * .4)}
        </g>
      ))}
      <text x="320" y="180" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>be patient, be polite, be precise</text>
    </Frame>
  ),

  'linux-fs': () => (
    <Frame vb="0 0 640 280">
      {box(280, 14, 80, 34, NEON, '/')}
      {[['/etc', 40, AMBER], ['/home', 150, CYAN], ['/var', 260, AMBER], ['/usr', 370, NEON], ['/proc', 480, DIM]].map(([t, x, c], i) => (
        <g key={i}>{box(x as number, 110, 100, 34, c as string, t as string)}{flow(320, 48, (x as number) + 50, 110, c as string, i * .3)}</g>
      ))}
      {[['config', 40], ['you/', 150], ['logs', 260], ['bin lib', 370], ['kernel view', 480]].map(([t, x], i) => (
        <g key={i}><text x={(x as number) + 50} y="186" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={DIM}>{t as string}</text></g>
      ))}
      <text x="320" y="250" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>everything is a file under one tree</text>
    </Frame>
  ),
  'pipes': () => (
    <Frame vb="0 0 640 200">
      {box(20, 72, 110, 50, CYAN, 'cat log')}
      {box(190, 72, 110, 50, NEON, 'grep fail')}
      {box(360, 72, 110, 50, AMBER, 'sort | uniq')}
      {box(530, 72, 90, 50, NEON, 'head')}
      {flow(130, 97, 190, 97, CYAN)}{flow(300, 97, 360, 97, NEON, .4)}{flow(470, 97, 530, 97, AMBER, .8)}
      <text x="320" y="170" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>small tools, chained by |</text>
    </Frame>
  ),
  'permissions': () => (
    <Frame vb="0 0 640 230">
      <text x="320" y="44" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="20" fill="#d8e6e1">-rwxr-x---</text>
      {[['owner', 'rwx = 7', 215, NEON], ['group', 'r-x = 5', 320, CYAN], ['others', '--- = 0', 425, CRIT]].map(([t, d, x, c], i) => (
        <g key={i}>
          <rect x={(x as number) - 48} y="90" width="96" height="70" rx="8" fill="#0c1114" stroke={c as string} strokeWidth="1.5" />
          <text x={x as number} y="120" textAnchor="middle" fontFamily="Chakra Petch" fontSize="15" fill={c as string}>{t as string}</text>
          <text x={x as number} y="144" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{d as string}</text>
          <circle cx={x as number} cy="90" r="4" fill={c as string}><animate attributeName="opacity" values="1;.2;1" dur="2s" begin={`${i * .5}s`} repeatCount="indefinite" /></circle>
        </g>
      ))}
      <text x="320" y="205" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>chmod 750 file</text>
    </Frame>
  ),
  'boot-flow': () => (
    <Frame vb="0 0 640 210">
      {[['Firmware', 20, AMBER], ['Bootloader', 140, CYAN], ['Kernel', 260, NEON], ['init/systemd', 380, AMBER], ['Login', 520, CYAN]].map(([t, x, c], i) => (
        <g key={i}>{box(x as number, 80, i === 3 ? 120 : 100, 50, c as string, t as string)}{i < 4 && flow((x as number) + (i === 3 ? 120 : 100), 105, [140, 260, 380, 520][i], 105, c as string, i * .35)}</g>
      ))}
      <text x="320" y="178" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>power on to prompt in five hand-offs</text>
    </Frame>
  ),
  'process-states': () => (
    <Frame vb="0 0 640 240">
      {box(40, 100, 110, 46, CYAN, 'New')}
      {box(200, 100, 110, 46, NEON, 'Running')}
      {box(200, 10, 110, 46, AMBER, 'Sleeping')}
      {box(200, 190, 110, 40, CRIT, 'Stopped')}
      {box(380, 100, 110, 46, DIM, 'Zombie')}
      {box(530, 100, 90, 46, DIM, 'Exited')}
      {flow(150, 123, 200, 123, CYAN)}{flow(255, 100, 255, 56, AMBER, .4)}{flow(255, 146, 255, 190, CRIT, .8)}{flow(310, 123, 380, 123, DIM, 1.2)}{flow(490, 123, 530, 123, DIM, 1.6)}
    </Frame>
  ),
  'net-stack': () => (
    <Frame vb="0 0 640 260">
      {[['Application · curl, ssh', NEON], ['Transport · TCP / UDP ports', CYAN], ['Network · IP addresses', AMBER], ['Link · Ethernet, Wi-Fi', CRIT]].map(([t, c], i) => (
        <g key={i}>
          <rect x="120" y={20 + i * 56} width="400" height="44" rx="6" fill="#0c1114" stroke={c as string} strokeWidth="1.5" />
          <text x="320" y={47 + i * 56} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{t as string}</text>
          <circle cx="140" r="3.5" fill={c as string}><animate attributeName="cy" values={`${30 + i * 56};${54 + i * 56}`} dur="1.6s" begin={`${i * .3}s`} repeatCount="indefinite" /></circle>
        </g>
      ))}
    </Frame>
  ),
  'package-flow': () => (
    <Frame vb="0 0 640 210">
      {box(20, 80, 110, 50, CYAN, 'apt update')}
      {box(180, 80, 120, 50, NEON, 'Repo index')}
      {box(350, 80, 120, 50, AMBER, 'Verify sig')}
      {box(520, 80, 100, 50, NEON, 'Install')}
      {flow(130, 105, 180, 105, CYAN)}{flow(300, 105, 350, 105, NEON, .4)}{flow(470, 105, 520, 105, AMBER, .8)}
      <text x="320" y="170" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>signed packages from trusted repositories</text>
    </Frame>
  ),
  'subnet-split': () => (
    <Frame vb="0 0 640 240">
      {[[1, 0, 560, NEON, '192.168.1.0/24 · 254 hosts'], [2, 0, 280, CYAN, '/25 · 126'], [2, 280, 280, CYAN, '/25 · 126'], [4, 0, 140, AMBER, '/26 · 62'], [4, 140, 140, AMBER, '/26 · 62'], [4, 280, 140, AMBER, '/26 · 62'], [4, 420, 140, AMBER, '/26 · 62']].map(([lvl, x, w, c, t], i) => (
        <g key={i}>
          <rect x={40 + (x as number)} y={20 + ((lvl === 1 ? 0 : lvl === 2 ? 1 : 2) * 64)} width={(w as number) - 4} height="48" rx="6" fill="#0c1114" stroke={c as string} strokeWidth="1.5">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" begin={`${(lvl as number) * .3}s`} repeatCount="indefinite" />
          </rect>
          <text x={40 + (x as number) + ((w as number) - 4) / 2} y={49 + ((lvl === 1 ? 0 : lvl === 2 ? 1 : 2) * 64)} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#d8e6e1">{t as string}</text>
        </g>
      ))}
      <text x="320" y="224" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>each extra prefix bit halves the block</text>
    </Frame>
  ),
  'load-balancer': () => (
    <Frame vb="0 0 640 260">
      {box(30, 105, 110, 50, CYAN, 'Clients')}
      {box(250, 105, 140, 50, AMBER, 'Load balancer')}
      {[0, 1, 2].map(i => (
        <g key={i}>{box(500, 30 + i * 80, 120, 44, NEON, `App server ${i + 1}`)}{flow(390, 130, 500, 52 + i * 80, NEON, i * .5)}</g>
      ))}
      {flow(140, 130, 250, 130, CYAN)}
      <text x="320" y="250" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>health checks remove a dead server from rotation</text>
    </Frame>
  ),
  'firewall-zones': () => (
    <Frame vb="0 0 640 260">
      {box(20, 100, 110, 50, CRIT, 'Internet')}
      {box(250, 100, 120, 50, AMBER, 'Firewall')}
      {box(480, 30, 140, 50, CYAN, 'DMZ · web')}
      {box(480, 105, 140, 50, NEON, 'LAN · users')}
      {box(480, 180, 140, 50, DIM, 'Data · DB')}
      {flow(130, 125, 250, 125, CRIT)}{flow(370, 120, 480, 55, CYAN, .4)}{flow(370, 125, 480, 130, NEON, .8)}
      <line x1="370" y1="135" x2="480" y2="205" stroke={LINE} strokeDasharray="4 4" />
      <text x="425" y="182" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={CRIT}>blocked</text>
      <text x="320" y="252" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={DIM}>default deny, allow only what each zone needs</text>
    </Frame>
  ),
  'hunter-loop': () => (
    <Frame vb="0 0 640 270">
      {[['Scope', 320, 42, NEON], ['Map', 505, 112, CYAN], ['Hypothesis', 435, 218, AMBER], ['Evidence', 205, 218, CRIT], ['Report / stop', 135, 112, NEON]].map(([t, x, y, c], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="37" fill="#0c1114" stroke={c as string} strokeWidth="1.5" />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d8e6e1">{t as string}</text>
        </g>
      ))}
      {[[350, 55, 475, 100], [492, 142, 452, 190], [404, 220, 246, 220], [188, 190, 148, 142], [165, 100, 290, 55]].map(([x1, y1, x2, y2], i) => <g key={i}>{flow(x1, y1, x2, y2, i === 2 ? AMBER : NEON, i * .28)}</g>)}
      <text x="320" y="143" textAnchor="middle" fontFamily="Chakra Petch" fontSize="17" fill={DIM}>AUTHORIZED HUNT LOOP</text>
    </Frame>
  ),
  'command-safety': () => (
    <Frame vb="0 0 640 260">
      {box(30, 105, 140, 56, CYAN, 'User input')}
      {box(250, 42, 150, 56, CRIT, 'Shell string')}
      {box(250, 165, 150, 56, NEON, 'Argument array')}
      {box(470, 105, 140, 56, AMBER, 'Program')}
      {flow(170, 122, 250, 70, CRIT)}
      {flow(400, 70, 470, 122, CRIT, .6)}
      {flow(170, 145, 250, 193, NEON, .3)}
      {flow(400, 193, 470, 145, NEON, .9)}
      <text x="325" y="122" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={CRIT}>interprets syntax</text>
      <text x="325" y="145" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={NEON}>keeps data separate</text>
    </Frame>
  ),
  'csrf-flow': () => (
    <Frame vb="0 0 640 270">
      {box(20, 100, 145, 58, CRIT, 'evil.test form')}
      {box(245, 100, 155, 58, CYAN, 'Victim Browser')}
      {box(475, 100, 145, 58, AMBER, 'target.tld API')}
      {flow(165, 129, 245, 129, CRIT, 0)}
      {flow(400, 129, 475, 129, CRIT, 0.7)}
      <text x="322" y="78" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={NEON}>auto-attaches Cookie: session=...</text>
      <text x="205" y="114" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>auto POST</text>
      <text x="438" y="114" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>+ Cookie</text>
      <text x="320" y="218" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={CRIT}>Server cannot tell forged cross-site POST from real user click without a token</text>
    </Frame>
  ),
  'samesite-matrix': () => (
    <Frame vb="0 0 640 270">
      {box(25, 36, 175, 54, NEON, 'SameSite=Strict')}
      {box(232, 36, 175, 54, AMBER, 'SameSite=Lax')}
      {box(440, 36, 175, 54, CRIT, 'SameSite=None')}
      {box(25, 140, 175, 86, LINE, 'Blocks ALL cross-site')}
      {box(232, 140, 175, 86, LINE, 'Allows top-level GET')}
      {box(440, 140, 175, 86, LINE, 'Sends on ALL reqs')}
      {flow(112, 90, 112, 140, NEON, 0)}
      {flow(320, 90, 320, 140, AMBER, 0.4)}
      {flow(527, 90, 527, 140, CRIT, 0.8)}
      <text x="112" y="205" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={NEON}>GET ✗ · POST ✗</text>
      <text x="320" y="205" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={AMBER}>GET ✓ · POST ✗</text>
      <text x="527" y="205" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={CRIT}>GET ✓ · POST ✓</text>
    </Frame>
  ),
}

export function Visual({ id, caption }: { id: string; caption?: string }) {
  const V = VISUALS[id]
  return (
    <figure className="my-8 border border-line rounded-lg overflow-hidden bg-panel">
      <div className="bg-grid p-6 md:p-8 scanlines">{V ? <V /> : <div className="text-dim font-mono text-sm py-8 text-center">[visual: {id}]</div>}</div>
      {caption && <figcaption className="border-t border-line px-4 py-2 font-mono text-[11px] text-dim">▸ {caption}</figcaption>}
    </figure>
  )
}

/* ---- flat icon set for lesson chips / cards ---- */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
export const ICONS: Record<string, JSX.Element> = {
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" {...P} /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" {...P} /></>,
  upload: <><path d="M12 16V4M6 10l6-6 6 6M4 20h16" {...P} /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" {...P} /><path d="M14 2v6h6" {...P} /></>,
  search: <><circle cx="11" cy="11" r="7" {...P} /><path d="m20 20-4-4" {...P} /></>,
  repeat: <><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" {...P} /></>,
  cpu: <><rect x="6" y="6" width="12" height="12" rx="2" {...P} /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" {...P} /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" {...P} /><path d="M3 9h18M9 21V9" {...P} /></>,
  unlock: <><rect x="4" y="10" width="16" height="11" rx="2" {...P} /><path d="M8 10V7a4 4 0 0 1 7.5-2" {...P} /></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0" {...P} /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" {...P} /><path d="m3 7 9 6 9-6" {...P} /></>,
  link: <><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" {...P} /></>,
  puzzle: <><path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4H4a2 2 0 1 1 0-4h2V6h4z" {...P} /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...P} /></>,
  globe: <><circle cx="12" cy="12" r="9" {...P} /><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" {...P} /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" {...P} /><path d="M8 10V7a4 4 0 0 1 8 0v3" {...P} /></>,
  key: <><circle cx="8" cy="15" r="4" {...P} /><path d="M11 12l9-9 2 2-2 2 2 2-3 1-3 3" {...P} /></>,
  bug: <><rect x="8" y="6" width="8" height="14" rx="4" {...P} /><path d="M8 10H3M8 14H3M8 18l-3 2M16 10h5M16 14h5M16 18l3 2M9 6l2-3M15 6l-2-3" {...P} /></>,
  crosshair: <><circle cx="12" cy="12" r="8" {...P} /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" {...P} /></>,
  code: <><polyline points="16 18 22 12 16 6" {...P} /><polyline points="8 6 2 12 8 18" {...P} /></>,
  terminal: <><polyline points="4 17 10 11 4 5" {...P} /><line x1="12" y1="19" x2="20" y2="19" {...P} /></>,
  network: <><circle cx="5" cy="6" r="2" {...P} /><circle cx="19" cy="6" r="2" {...P} /><circle cx="12" cy="18" r="2" {...P} /><path d="M7 7l4 9M17 7l-4 9" {...P} /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" {...P} /><circle cx="12" cy="12" r="3" {...P} /></>,
  fire: <><path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4c0 1 1 2 2 2c0-3-1-5-1-8z" {...P} /></>,
  layers: <><polygon points="12 2 22 8 12 14 2 8" {...P} /><polyline points="2 16 12 22 22 16" {...P} /></>,
  zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10" {...P} /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" {...P} /><rect x="3" y="13" width="18" height="7" rx="2" {...P} /><line x1="7" y1="7.5" x2="7" y2="7.5" {...P} /><line x1="7" y1="16.5" x2="7" y2="16.5" {...P} /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" {...P} /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" {...P} /></>,
  target: <><circle cx="12" cy="12" r="9" {...P} /><circle cx="12" cy="12" r="5" {...P} /><circle cx="12" cy="12" r="1" {...P} /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" {...P} /><path d="M9 3v15M15 6v15" {...P} /></>,
  check: <><path d="m5 12 4 4L19 6" {...P} /></>,
  flag: <><path d="M4 22V4s2-1 5-1 5 2 8 2 3-1 3-1v11s-1 1-3 1-5-2-8-2-5 1-5 1" {...P} /></>,
  award: <><circle cx="12" cy="9" r="6" {...P} /><path d="M9 14l-2 8 5-3 5 3-2-8" {...P} /></>,
  'git-branch': <><line x1="6" y1="3" x2="6" y2="15" {...P} /><circle cx="18" cy="6" r="3" {...P} /><circle cx="6" cy="18" r="3" {...P} /><path d="M18 9a9 9 0 0 1-9 9" {...P} /></>,
  clock: <><circle cx="12" cy="12" r="9" {...P} /><polyline points="12 7 12 12 15 14" {...P} /></>,
  user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" {...P} /><circle cx="12" cy="7" r="4" {...P} /></>,
}
export function Icon({ n, className, style }: { n: string; className?: string; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 24 24" className={className} style={style}>{ICONS[n] ?? ICONS.code}</svg>
}
