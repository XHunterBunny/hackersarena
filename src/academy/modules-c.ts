import type { Chapter } from './types'

export const chapterC: Chapter = {
  title: '08 · Access, APIs & the bounty process',
  lessons: [
    // ───────────────────────── 34 · Brute forcing ─────────────────────────
    {
      id: 'mod-13-brute-force',
      title: '34. Login Brute Forcing (and Why You Rarely Do It)',
      mins: 12,
      icon: 'key',
      blocks: [
        {
          t: 'p',
          v: 'Credential guessing is the loudest, least welcome technique in the toolbox. Understanding it matters because you will be asked to judge whether a login form resists it, but in most bounty programs actually running it against production is forbidden. This lesson teaches the mechanics on a lab you own, then spends equal time on the controls that make guessing pointless.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'key', label: 'Credentials' },
            { icon: 'repeat', label: 'Rate limits' },
            { icon: 'lock', label: 'Lockout' },
            { icon: 'shield', label: 'MFA' },
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'Read the program policy first. Most bounty scopes list "brute force", "credential stuffing" and "DoS" as out of scope. Only run these demos against your own lab (lab.local) or a target whose written rules explicitly permit them.',
        },
        { t: 'visual', id: 'brute-lockout', caption: 'Attempts climb until a control trips: delay, lockout or challenge.' },
        { t: 'h', v: 'Three flavours of guessing' },
        {
          t: 'cards',
          v: [
            { icon: 'repeat', title: 'Brute force', v: 'Many passwords against one account. Noisy and easy to lock out, so it works only when no throttle exists.' },
            { icon: 'layers', title: 'Password spraying', v: 'One or two very common passwords across many accounts. Stays under per-account counters, so defenders need per-IP and global detection.' },
            { icon: 'database', title: 'Credential stuffing', v: 'Replaying email/password pairs leaked from other sites. Succeeds because people reuse passwords.' },
          ],
        },
        { t: 'h', v: 'A tiny, rate-limited lab demo' },
        {
          t: 'p',
          v: 'On a deliberately weak practice app you run yourself, a short wordlist and a polite delay is enough to show the point. Note the small list, single thread and explicit sleep.',
        },
        {
          t: 'code',
          lang: 'bash',
          v: `# LAB ONLY: your own app at http://lab.local:8080/login
# 5 candidate passwords, 1 request per second, one account you created
for pw in password1 letmein Summer2026 qwerty123 admin123; do
  code=$(curl -s -o /dev/null -w "%{http_code}" \\
    -d "user=labuser&pass=$pw" http://lab.local:8080/login)
  echo "$pw -> $code"
  sleep 1          # deliberate throttle, never remove this on shared systems
done`,
        },
        {
          t: 'term',
          title: 'lab.local login probe',
          lines: [
            { k: 'cmd', v: './probe.sh labuser' },
            { k: 'out', v: 'password1 -> 401' },
            { k: 'out', v: 'letmein -> 401' },
            { k: 'out', v: 'Summer2026 -> 401' },
            { k: 'warn', v: 'qwerty123 -> 429 (Too Many Requests)' },
            { k: 'warn', v: 'Retry-After: 60 header present' },
            { k: 'ok', v: 'Throttle engaged after 4 attempts: control works' },
            { k: 'ok', v: 'Stopping. Finding = none, this login is resilient' },
          ],
        },
        { t: 'h', v: 'What to report instead' },
        {
          t: 'list',
          v: [
            'No throttling at all on login, reset or OTP endpoints, shown with a handful of requests, not thousands.',
            'Account enumeration: different messages or timings for "unknown user" versus "wrong password".',
            'A 4-digit reset or MFA code with no attempt limit, demonstrated on your own test account.',
            'Default or vendor credentials on an admin panel that the policy lets you test.',
          ],
        },
        { t: 'h', v: 'Defensive fix' },
        {
          t: 'code',
          lang: 'ts',
          v: `// Express-style sketch: throttle per account AND per IP, uniform errors
const fails = new Map<string, { n: number; until: number }>()

function check(key: string) {
  const f = fails.get(key)
  return !(f && f.until > Date.now())
}
function record(key: string, ok: boolean) {
  if (ok) return fails.delete(key)
  const f = fails.get(key) ?? { n: 0, until: 0 }
  f.n++
  // exponential backoff: 2^n seconds, capped at 15 minutes
  f.until = Date.now() + Math.min(2 ** f.n * 1000, 900_000)
  fails.set(key, f)
}
// Always reply "Invalid username or password" (same text, similar timing).
// Add MFA, and reject passwords found in breach corpora at signup.`,
        },
        {
          t: 'steps',
          v: [
            { title: 'Throttle', v: 'Per-account backoff plus per-IP and global limits to catch spraying.' },
            { title: 'Uniform responses', v: 'Identical messages and similar latency for every failure path.' },
            { title: 'Second factor', v: 'MFA makes a guessed or stuffed password insufficient.' },
            { title: 'Breached-password check', v: 'Block known-leaked passwords when users set them.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Why is password spraying harder to stop with a simple per-account lockout?',
          options: [
            'It sends one or two guesses to each of many accounts, so no single account reaches the threshold',
            'It uses encrypted traffic that lockouts cannot read',
            'It only works against accounts with MFA',
            'Lockouts only apply to admin users',
          ],
          answer: 0,
          why: 'Spraying spreads attempts across many accounts; detection needs per-IP, global and anomaly signals in addition to per-account counters.',
        },
      ],
    },

    // ───────────────────────── 35 · Broken auth ─────────────────────────
    {
      id: 'mod-14-broken-auth',
      title: '35. Broken Authentication',
      mins: 13,
      icon: 'unlock',
      blocks: [
        {
          t: 'p',
          v: 'Authentication answers "who are you?" and is where a surprising number of critical bugs hide. They are rarely about cracking a password. They are about flows that forget to check something: a reset token that never expires, a session that survives logout, or a step that can be skipped entirely.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'lock', label: 'Sessions' },
            { icon: 'mail', label: 'Reset flows' },
            { icon: 'key', label: 'Tokens' },
            { icon: 'unlock', label: 'Bypass' },
          ],
        },
        { t: 'visual', id: 'auth-vs-authz', caption: 'Authentication proves identity; authorization decides what that identity may do.' },
        { t: 'h', v: 'Where authentication breaks' },
        {
          t: 'table',
          head: ['Weak spot', 'What you look for', 'Why it hurts'],
          rows: [
            ['Session fixation', 'Session ID unchanged before and after login', 'Attacker pre-sets a known ID, then rides the victim login'],
            ['Predictable tokens', 'Reset links built from timestamps or small counters', 'Tokens can be guessed without email access'],
            ['Logout that does not log out', 'Old cookie still accepted after logout', 'Stolen cookies stay valid indefinitely'],
            ['Skippable steps', 'Going straight to the post-MFA URL', 'Second factor becomes decorative'],
            ['Host header trust', 'Reset link built from the request Host', 'Victim is emailed a link to an attacker domain'],
          ],
        },
        { t: 'h', v: 'Probing your own lab' },
        {
          t: 'code',
          lang: 'bash',
          v: `# 1) Is the session ID rotated at login? (lab account you own)
curl -s -i -c before.txt http://lab.local:8080/ | grep -i set-cookie
curl -s -i -b before.txt -c after.txt -d "user=me&pass=labpass" \\
  http://lab.local:8080/login | grep -i set-cookie
# Same value in both? Session fixation candidate.

# 2) Does the old cookie survive logout?
curl -s -b after.txt http://lab.local:8080/logout -o /dev/null
curl -s -b after.txt -o /dev/null -w "%{http_code}\\n" http://lab.local:8080/account
# 200 here means the server never invalidated the session.`,
        },
        {
          t: 'term',
          title: 'session lifecycle check',
          lines: [
            { k: 'cmd', v: './check-session.sh lab.local' },
            { k: 'out', v: 'pre-login  sid=a91f...c02' },
            { k: 'warn', v: 'post-login sid=a91f...c02  (unchanged!)' },
            { k: 'err', v: 'FINDING: session fixation, ID not rotated on login' },
            { k: 'out', v: 'logout -> GET /account with old cookie' },
            { k: 'warn', v: 'HTTP 200, session still valid after logout' },
            { k: 'ok', v: 'cookie flags: HttpOnly Secure SameSite=Lax present' },
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'Test only with accounts you created. Never attempt to take over another real user, even to "prove" impact. A second test account of your own is the proof.',
        },
        { t: 'h', v: 'Reset-flow review checklist' },
        {
          t: 'steps',
          v: [
            { title: 'Token quality', v: 'Request two tokens for your own account. Do they look random, or do they differ by a few characters?' },
            { title: 'Lifetime and reuse', v: 'Use a token, then try it again. Request a new one, then try the older one. All should fail.' },
            { title: 'Link construction', v: 'Change the Host or forwarded-host header on your own request. Does the emailed link follow it?' },
            { title: 'Response leakage', v: 'Does the API reply to the reset request include the token or reveal whether the email exists?' },
          ],
        },
        { t: 'h', v: 'Defensive fix' },
        {
          t: 'code',
          lang: 'ts',
          v: `import { randomBytes, createHash } from 'node:crypto'

// Reset token: 256 bits random, stored hashed, single use, 15 min life
export function issueResetToken(userId: string) {
  const raw = randomBytes(32).toString('base64url')
  const hash = createHash('sha256').update(raw).digest('hex')
  saveToken({ userId, hash, expires: Date.now() + 15 * 60_000, used: false })
  return raw // emailed; only the hash is kept server-side
}

// On login: issue a brand new session, discard the old one
export function onLogin(req: Req, user: User) {
  req.session.regenerate()        // defeats fixation
  req.session.userId = user.id
}
// On logout: destroy server-side, not just clear the cookie
export function onLogout(req: Req) { req.session.destroy() }
// Build reset links from a configured BASE_URL, never the Host header.`,
        },
        {
          t: 'quiz',
          q: 'A site emails reset links built from the incoming Host header. What is the core risk?',
          options: [
            'The link will be too long for email clients',
            'The password hash leaks to the user',
            'An attacker can make the victim receive a link pointing at the attacker domain',
            'Sessions stop expiring',
          ],
          answer: 2,
          why: 'If the link origin is attacker controlled, clicking it can hand the token to the attacker. Use a fixed configured base URL.',
        },
      ],
    },

    // ───────────────────────── 36 · File inclusion ─────────────────────────
    {
      id: 'mod-16-file-inclusion',
      title: '36. File Inclusion & Path Traversal',
      mins: 13,
      icon: 'file',
      blocks: [
        {
          t: 'p',
          v: 'Some applications build a file path from user input: a language picker, a template name, a download parameter. When that input is not constrained, the server can be nudged into reading files it never meant to expose, or in the worst case executing them. This lesson covers the read side (local file inclusion and traversal) in a lab and how to close it.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'file', label: 'LFI' },
            { icon: 'map', label: 'Traversal' },
            { icon: 'search', label: 'Filters' },
            { icon: 'shield', label: 'Allow-lists' },
          ],
        },
        { t: 'visual', id: 'lfi-traversal', caption: 'Each ../ climbs one directory out of the intended folder.' },
        {
          t: 'img',
          id: 'https://images.unsplash.com/photo-1549605659-32d82da3a059?w=1200&h=500&fit=crop&auto=format',
          caption: 'Every path the server builds from input is a door. Decide which doors exist.',
        },
        { t: 'h', v: 'Spotting candidates' },
        {
          t: 'list',
          v: [
            'Parameters named page, file, lang, template, view, path, doc or include.',
            'Values that look like filenames: about.html, en.json, report_2026.pdf.',
            'Download endpoints returning attachments from a server-side directory.',
            'Error messages that print a full filesystem path or mention include/require failure.',
          ],
        },
        { t: 'h', v: 'A benign probe on your own lab' },
        {
          t: 'code',
          lang: 'bash',
          v: `# LAB ONLY: vulnerable practice app you host at http://lab.local:8080
# Baseline: the normal request
curl -s "http://lab.local:8080/view?page=about.html" | head -5

# Traversal test: read a harmless, world-readable file
curl -s "http://lab.local:8080/view?page=../../../../etc/hostname"

# Common filter bypass ideas to confirm a weak blacklist (lab only)
curl -s "http://lab.local:8080/view?page=....//....//....//etc/hostname"
curl -s "http://lab.local:8080/view?page=..%2f..%2f..%2fetc%2fhostname"`,
        },
        {
          t: 'term',
          title: 'traversal probe, lab.local',
          lines: [
            { k: 'cmd', v: 'curl -s "http://lab.local:8080/view?page=about.html"' },
            { k: 'out', v: '<h1>About the lab</h1>' },
            { k: 'cmd', v: 'curl -s ".../view?page=../../../../etc/hostname"' },
            { k: 'err', v: 'Warning: include(pages/../../../../etc/hostname): path echoed' },
            { k: 'warn', v: 'Response body: lab-web-01 (file outside web root read)' },
            { k: 'cmd', v: 'curl -s ".../view?page=..%2f..%2f..%2fetc%2fhostname"' },
            { k: 'warn', v: 'Encoded variant also succeeds: filter is a naive blacklist' },
            { k: 'ok', v: 'Stop here. A hostname read proves the flaw; do not pull secrets.' },
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'Prove impact with the least sensitive file possible (hostname, OS release). Never read credentials, keys or other users data on a real target, and stop as soon as the flaw is demonstrated.',
        },
        { t: 'h', v: 'Why blacklists fail' },
        {
          t: 'table',
          head: ['Naive filter', 'Why it breaks'],
          rows: [
            ['Strip "../" once', 'Nested input like ....// collapses back into ../ after stripping'],
            ['Block the literal "../"', 'URL-encoded or double-encoded forms decode later in the pipeline'],
            ['Require a .png suffix', 'Null bytes (old runtimes) or a path that happens to end correctly can defeat it'],
            ['Check prefix only', 'pages/../../x still starts with pages/'],
          ],
        },
        { t: 'h', v: 'Defensive fix' },
        {
          t: 'code',
          lang: 'ts',
          v: `import path from 'node:path'

// Best: no user-controlled paths at all. Map a key to a known file.
const PAGES: Record<string, string> = {
  about: 'about.html',
  contact: 'contact.html',
}
export function pickPage(key: string) {
  const file = PAGES[key]
  if (!file) throw new Error('not found')   // unknown key, reject
  return file
}

// If you must accept filenames: resolve, then confirm containment
const ROOT = path.resolve('/srv/app/pages')
export function safeJoin(name: string) {
  const full = path.resolve(ROOT, name)
  if (!full.startsWith(ROOT + path.sep)) throw new Error('forbidden')
  return full
}
// Also: run the app as a low-privilege user, and disable remote includes.`,
        },
        {
          t: 'quiz',
          q: 'Which control is the most robust against path traversal?',
          options: [
            'Removing every "../" from the input',
            'Mapping user-supplied keys to a fixed allow-list of files',
            'Hiding error messages only',
            'Converting the input to lowercase',
          ],
          answer: 1,
          why: 'If users never supply a path, there is nothing to traverse. Sanitising strings is fragile; allow-lists and resolved-path containment checks are solid.',
        },
      ],
    },

    // ───────────────────────── 37 · APIs ─────────────────────────
    {
      id: 'mod-18-web-api',
      title: '37. Web Service & API Attacks',
      mins: 14,
      icon: 'network',
      blocks: [
        {
          t: 'p',
          v: 'Modern apps are a thin front end over APIs, and APIs tend to trust the client more than they should. Most high-value API bugs are logic and authorization flaws rather than clever injections: the server answers a valid-looking request without asking whether this caller should get this object.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'network', label: 'REST' },
            { icon: 'layers', label: 'GraphQL' },
            { icon: 'key', label: 'Tokens' },
            { icon: 'target', label: 'BOLA / IDOR' },
            { icon: 'code', label: 'Schemas' },
          ],
        },
        { t: 'visual', id: 'api-layers', caption: 'Gateway, auth, business logic and data: a check missing in any layer is a bug.' },
        { t: 'h', v: 'Map before you poke' },
        {
          t: 'steps',
          v: [
            { title: 'Find the contract', v: 'Look for OpenAPI/Swagger files, GraphQL introspection, or the endpoints the front end calls in browser dev tools.' },
            { title: 'Build a role matrix', v: 'Create two ordinary accounts of your own plus, if allowed, an admin test account. Record which calls each can make.' },
            { title: 'Swap identities', v: 'Replay account A requests with account B token and object IDs. Compare status codes and bodies.' },
            { title: 'Mind the verbs', v: 'If GET is protected, try PUT, PATCH and DELETE on the same path. Check older /v1/ routes too.' },
          ],
        },
        { t: 'visual', id: 'idor-flow', caption: 'Object-level authorization: changing the ID must not change whose data you see.' },
        { t: 'h', v: 'Probing your own lab API' },
        {
          t: 'code',
          lang: 'bash',
          v: `# LAB ONLY: two test users you created on api.lab.local
TOKEN_A="eyJ...userA"   # placeholder, use your own lab token
TOKEN_B="eyJ...userB"

# A reads their own order (expected 200)
curl -s -H "Authorization: Bearer $TOKEN_A" https://api.lab.local/v1/orders/1001

# B tries to read A order: should be 403/404, anything else is BOLA
curl -s -o /dev/null -w "%{http_code}\\n" \\
  -H "Authorization: Bearer $TOKEN_B" https://api.lab.local/v1/orders/1001

# Does introspection expose the whole GraphQL schema?
curl -s https://api.lab.local/graphql -H "Content-Type: application/json" \\
  -d '{"query":"{ __schema { types { name } } }"}'`,
        },
        {
          t: 'term',
          title: 'api.lab.local authz matrix',
          lines: [
            { k: 'cmd', v: './matrix.sh orders' },
            { k: 'ok', v: 'A -> /orders/1001  200 (own)' },
            { k: 'ok', v: 'B -> /orders/2044  200 (own)' },
            { k: 'err', v: 'B -> /orders/1001  200 (belongs to A!)' },
            { k: 'warn', v: 'PATCH /users/2 as user 1 -> 200, role field writable' },
            { k: 'warn', v: 'GraphQL introspection enabled in this environment' },
            { k: 'ok', v: 'DELETE /orders/1001 as B -> 403' },
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'Use only accounts and objects you own. Do not enumerate real customer IDs to prove a point; one cross-account read between your two test users is enough. Honour rate limits and avoid data-modifying calls on production unless explicitly allowed.',
        },
        { t: 'h', v: 'Common API weaknesses' },
        {
          t: 'cards',
          v: [
            { icon: 'target', title: 'BOLA / IDOR', v: 'Object IDs accepted without checking ownership.' },
            { icon: 'unlock', title: 'Function-level gaps', v: 'Admin routes reachable by normal users because only the UI hides them.' },
            { icon: 'layers', title: 'Mass assignment', v: 'Clients can set fields such as role or price by adding them to the JSON body.' },
            { icon: 'eye', title: 'Excessive data exposure', v: 'Responses return whole records and rely on the front end to hide fields.' },
          ],
        },
        { t: 'h', v: 'Defensive fix' },
        {
          t: 'code',
          lang: 'ts',
          v: `// Authorization belongs in the server, on every object access
app.get('/v1/orders/:id', auth, async (req, res) => {
  const order = await db.orders.findOne({
    id: req.params.id,
    ownerId: req.user.id,        // scope the query to the caller
  })
  if (!order) return res.sendStatus(404)   // same answer for "missing" and "not yours"
  res.json(pick(order, ['id', 'status', 'total']))  // explicit output allow-list
})

// Mass assignment: accept only fields you name
const allowed = ['displayName', 'email']
const patch = pick(req.body, allowed)

// GraphQL: disable introspection in production, cap depth and cost`,
        },
        {
          t: 'quiz',
          q: 'User B requests /orders/1001 (owned by A) with B own valid token and gets the order. What is this?',
          options: [
            'Broken authentication',
            'Broken object level authorization (IDOR/BOLA)',
            'A rate limiting issue',
            'A CORS misconfiguration',
          ],
          answer: 1,
          why: 'The caller is authenticated but not authorized for that object. The server must scope every lookup to the caller or check ownership.',
        },
      ],
    },

    // ───────────────────────── 38 · WordPress ─────────────────────────
    {
      id: 'mod-19-wordpress',
      title: '38. WordPress: Enumeration & Hardening',
      mins: 12,
      icon: 'layout',
      blocks: [
        {
          t: 'p',
          v: 'WordPress powers a huge slice of the web, which makes it a constant target. The core is well maintained; the risk sits in outdated plugins, abandoned themes, weak admin accounts and exposed defaults. Here you will learn to inventory your own install the way an assessor would, then fix what the inventory reveals.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'layout', label: 'CMS' },
            { icon: 'puzzle', label: 'Plugins' },
            { icon: 'search', label: 'Enumeration' },
            { icon: 'shield', label: 'Hardening' },
          ],
        },
        { t: 'visual', id: 'wp-anatomy', caption: 'Core, themes, plugins and uploads: each layer has its own patch cycle.' },
        {
          t: 'img',
          id: 'https://images.unsplash.com/photo-1680992046615-065f58bcb4d8?w=1200&h=500&fit=crop&auto=format',
          caption: 'Most WordPress compromises trace back to something that was installed and never updated.',
        },
        { t: 'h', v: 'What lives where' },
        {
          t: 'table',
          head: ['Path', 'Holds', 'Review point'],
          rows: [
            ['/wp-content/plugins/', 'Third-party features', 'Versions and whether each is still maintained'],
            ['/wp-content/themes/', 'Look and feel, sometimes logic', 'Unused themes should be deleted, not just disabled'],
            ['/wp-content/uploads/', 'Media files', 'Must never execute PHP'],
            ['/wp-json/wp/v2/users', 'REST user listing', 'Does it reveal login names publicly?'],
            ['/xmlrpc.php', 'Legacy remote API', 'Disable unless you truly need it'],
          ],
        },
        { t: 'h', v: 'Inventory your own lab install' },
        {
          t: 'code',
          lang: 'bash',
          v: `# LAB ONLY: WordPress you installed at http://wp.lab.local
# Passive fingerprint: generator tag and readme
curl -s http://wp.lab.local/ | grep -i 'name="generator"'
curl -s -o /dev/null -w "%{http_code}\\n" http://wp.lab.local/readme.html

# Is the REST user list public?
curl -s http://wp.lab.local/wp-json/wp/v2/users | head -c 200

# Authenticated inventory with WP-CLI (run on your lab host)
wp core version
wp plugin list --fields=name,status,version,update
wp user list --fields=ID,user_login,roles`,
        },
        {
          t: 'term',
          title: 'wp-cli inventory, wp.lab.local',
          lines: [
            { k: 'cmd', v: 'wp plugin list --fields=name,status,version,update' },
            { k: 'out', v: 'akismet         active    5.3      none' },
            { k: 'warn', v: 'old-gallery     active    1.2.0    available' },
            { k: 'warn', v: 'legacy-forms    inactive  0.9      available' },
            { k: 'cmd', v: 'curl -s .../wp-json/wp/v2/users' },
            { k: 'warn', v: '[{"id":1,"slug":"admin"}]  usernames exposed' },
            { k: 'ok', v: 'core is on latest release' },
            { k: 'ok', v: 'uploads/ returns 403 for .php requests' },
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'Scanning a site you do not own or have permission to test is not research, it is an incident. Against a bounty target, stay within scope, keep requests light, and report an outdated component only when you can tie it to a real, confirmed impact.',
        },
        { t: 'h', v: 'Hardening checklist' },
        {
          t: 'steps',
          v: [
            { title: 'Patch on a schedule', v: 'Enable automatic minor and plugin updates, and review the update queue weekly.' },
            { title: 'Remove, do not hoard', v: 'Delete inactive plugins and unused themes. Dormant code still sits on disk.' },
            { title: 'Lock down accounts', v: 'Unique admin usernames, strong passwords, MFA, and least-privilege roles.' },
            { title: 'Limit exposure', v: 'Disable XML-RPC and the public user listing if not needed; protect wp-login with rate limits.' },
            { title: 'Stop execution in uploads', v: 'Block PHP in the uploads folder at the web server.' },
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          v: `# Fixes for the lab findings above
wp plugin update --all
wp plugin delete legacy-forms          # inactive, remove it
wp theme delete twentytwentyone        # unused theme

# wp-config.php hardening
# define('DISALLOW_FILE_EDIT', true);  // no theme/plugin editor in admin
# define('WP_AUTO_UPDATE_CORE', true);

# nginx: never run PHP from uploads, block xmlrpc
# location ~* /wp-content/uploads/.*\\.php$ { deny all; }
# location = /xmlrpc.php { deny all; }`,
        },
        {
          t: 'quiz',
          q: 'Which single habit removes the most WordPress risk over time?',
          options: [
            'Hiding the generator meta tag',
            'Renaming the wp-admin folder',
            'Keeping core, plugins and themes updated and deleting unused ones',
            'Turning off the site search',
          ],
          answer: 2,
          why: 'Obscurity tweaks do not fix vulnerable code. Timely patching and removing unused components shrinks the real attack surface.',
        },
      ],
    },

    // ───────────────────────── 39 · Bounty process ─────────────────────────
    {
      id: 'mod-20-bounty-process',
      title: '39. The Bug Bounty Process: Scope to Payout',
      mins: 14,
      icon: 'flag',
      blocks: [
        {
          t: 'p',
          v: 'Technical skill finds bugs; process gets them paid. Hunters who treat scope, triage and communication as seriously as exploitation earn more, get invited to private programs, and avoid legal trouble. This lesson walks the whole lifecycle from picking a program to a clean, reproducible report.',
        },
        {
          t: 'badges',
          v: [
            { icon: 'map', label: 'Scope' },
            { icon: 'flag', label: 'Triage' },
            { icon: 'mail', label: 'Etiquette' },
            { icon: 'book', label: 'Write-ups' },
            { icon: 'award', label: 'Reputation' },
          ],
        },
        { t: 'visual', id: 'bounty-lifecycle', caption: 'Choose, recon, test, report, triage, fix, reward.' },
        { t: 'h', v: 'Choosing a program' },
        {
          t: 'cards',
          v: [
            { icon: 'book', title: 'Read the policy', v: 'Rewards, safe-harbour language, response targets and testing rules tell you how the team treats researchers.' },
            { icon: 'layers', title: 'Match your skills', v: 'Pick a technology you understand: a web app, an API, or mobile. Depth beats breadth.' },
            { icon: 'eye', title: 'Check the signals', v: 'Look at average time to triage, resolved report counts and recent payouts, where shown.' },
            { icon: 'zap', title: 'Weigh competition', v: 'Famous programs are crowded. Newer or narrower scopes often reward patient work.' },
          ],
        },
        { t: 'h', v: 'Reading scope like a contract' },
        {
          t: 'table',
          head: ['Section', 'Question to answer before testing'],
          rows: [
            ['In-scope assets', 'Is this exact hostname or app listed, including wildcard rules?'],
            ['Out-of-scope assets', 'Third-party services and acquired domains are often excluded'],
            ['Forbidden methods', 'DoS, social engineering, spam, automated scanning limits, data access caps'],
            ['Out-of-scope bug types', 'Missing headers, self-XSS, rate limits, clickjacking on static pages are commonly excluded'],
            ['Safe harbour', 'Does the policy promise no legal action for good-faith testing?'],
          ],
        },
        {
          t: 'note',
          kind: 'warn',
          v: 'If an asset is not clearly in scope, treat it as out of scope and ask the program first. Good intent does not protect you from a computer-misuse claim outside written authorization.',
        },
        { t: 'visual', id: 'severity-scale', caption: 'Severity combines impact and likelihood, and is argued with evidence.' },
        { t: 'h', v: 'Triage states and what they mean' },
        {
          t: 'table',
          head: ['State', 'Meaning', 'Your move'],
          rows: [
            ['New', 'Submitted, not yet read', 'Wait within the stated response time'],
            ['Needs more info', 'Triager cannot reproduce', 'Reply fast with clearer steps or a short video'],
            ['Triaged', 'Confirmed as valid', 'Stay available for fix questions'],
            ['Duplicate', 'Someone reported it first', 'Accept gracefully and learn what was missed'],
            ['Informative / N/A', 'Real but low impact, or out of scope', 'Ask politely for reasoning, then move on'],
            ['Resolved', 'Fixed and awaiting or done with reward', 'Retest if invited, then request disclosure only if allowed'],
          ],
        },
        {
          t: 'term',
          title: 'report timeline, example.test program',
          lines: [
            { k: 'cmd', v: 'report submit --program example.test --title "IDOR in /v1/invoices"' },
            { k: 'ok', v: 'Report #48213 received' },
            { k: 'out', v: 'Status: New (day 0)' },
            { k: 'warn', v: 'Status: Needs more info (day 2): attach request/response pair' },
            { k: 'ok', v: 'Reply sent with two-account repro and redacted evidence' },
            { k: 'ok', v: 'Status: Triaged (day 4), severity High' },
            { k: 'out', v: 'Status: Resolved (day 19), bounty awarded' },
          ],
        },
        {
          t: 'img',
          id: 'https://images.unsplash.com/photo-1532522750741-628fde798c73?w=1200&h=500&fit=crop&auto=format',
          caption: 'A clear report saves the triager time, and saved time is the cheapest way to build trust.',
        },
        { t: 'h', v: 'Duplicates and communication etiquette' },
        {
          t: 'list',
          v: [
            'Search disclosed reports and the program changelog before investing hours in a well-known class of bug.',
            'Submit as soon as you have a confirmed, minimal proof. Sitting on findings to chain them invites duplicates.',
            'Be polite and brief. Never threaten disclosure, demand payment, or ping triagers repeatedly.',
            'Disagree with evidence, not emotion: add impact proof, not adjectives.',
            'Do not test further after you have proven the issue, and never retain or share any data you touched.',
          ],
        },
        { t: 'h', v: 'A report template that gets triaged fast' },
        {
          t: 'code',
          lang: 'markdown',
          v: `## Title
IDOR lets any user read other accounts invoices (GET /v1/invoices/{id})

## Summary
One sentence: what is broken, where, and who is affected.

## Steps to reproduce
1. Log in as test user A (a@example.test), note invoice id 5001.
2. Log in as test user B (b@example.test) and copy its bearer token.
3. Request GET /v1/invoices/5001 with B token.
4. Observe HTTP 200 with A invoice data (screenshot attached).

## Impact
Any authenticated user can read any invoice: names, addresses, totals.
Tested with two accounts I own; no other users data accessed.

## Suggested fix
Scope invoice queries to the authenticated owner and return 404 otherwise.

## Environment
Date/time (UTC), app version, browser or client, request IDs.`,
        },
        {
          t: 'code',
          lang: 'markdown',
          v: `<!-- Quality checklist before you press Submit -->
- [ ] Asset is in scope and method is allowed
- [ ] Reproduced twice, from a clean session
- [ ] Minimal steps, no unrelated noise
- [ ] Evidence redacted: no real personal data
- [ ] Impact stated honestly, not inflated
- [ ] A concrete remediation suggestion`,
        },
        {
          t: 'quiz',
          q: 'Your report is marked "Needs more info". What is the best response?',
          options: [
            'Close it and move to another program',
            'Repeat the same text in capitals',
            'Reply quickly with clearer numbered steps, evidence, and offer a short screen recording',
            'Escalate by threatening public disclosure',
          ],
          answer: 2,
          why: 'Triagers need reproducibility. Fast, specific, courteous detail keeps the report moving and protects your reputation.',
        },
      ],
    },
  ],
}
