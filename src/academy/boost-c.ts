import type { LBlock } from './types'

// Blocks APPENDED to the thin "bug-bounty-hunter-2026" path-* lessons in courses.ts,
// so each lesson stands alone as a full HTB-Academy / TryHackMe-quality resource.
// Ethical, in-scope framing only. Examples are lab-safe (localhost / Juice Shop / PortSwigger).
export const BOOST_C: Record<string, LBlock[]> = {
  'path-charter': [
    { t: 'h', v: 'Write the charter before you touch the target' },
    { t: 'p', v: 'A charter is a one-page contract with yourself. It records exactly what you are authorized to do, so that months later you can prove that every request you sent was inside the rules. Programs change scope, and disputes are settled by what the policy said on the day you tested, so copy the policy text and the date into your notes rather than relying on memory.' },
    { t: 'p', v: 'Read the full policy twice. The first pass tells you what is allowed; the second pass tells you what is forbidden. The forbidden list is usually where hunters get themselves into trouble, because an exciting technique is often the one the program has explicitly banned.' },
    { t: 'steps', v: [
      { title: 'Copy the scope', v: 'Paste in-scope and out-of-scope assets verbatim, with the policy URL and the date you read it.' },
      { title: 'List prohibited actions', v: 'Note banned methods such as automated scanning, denial of service, social engineering, or testing on real user data.' },
      { title: 'Define a stop condition', v: 'Decide in advance what makes you halt: a production error, a data leak, or any sign of instability.' },
    ] },
    { t: 'term', title: 'Start every session by recording authorization', lines: [
      { k: 'cmd', v: 'echo "program: acme-vdp | scope: *.example.test | read: 2026-09-30" >> ~/hunts/acme/charter.txt' },
      { k: 'ok', v: 'charter.txt updated' },
      { k: 'cmd', v: 'cat ~/hunts/acme/charter.txt' },
      { k: 'out', v: 'program: acme-vdp | scope: *.example.test | read: 2026-09-30' },
    ] },
    { t: 'table', head: ['Charter field', 'Purpose'], rows: [
      ['Program & URL', 'Proves which policy governs your work'],
      ['In-scope assets', 'The only systems you may send requests to'],
      ['Prohibited actions', 'Techniques that will get a report closed or an account banned'],
      ['Testing window', 'When, and how fast, you are permitted to test'],
      ['Stop condition', 'The signal that ends a session before you cause harm'],
    ] },
    { t: 'note', kind: 'info', v: 'Safe harbor language matters. A clear good-faith research clause is your protection; if a program lacks one, treat the scope even more conservatively.' },
    { t: 'sources', v: [
      { label: 'disclose.io · Safe harbor & policy templates', url: 'https://github.com/disclose/dioterms', note: 'CC0 · standard VDP and safe-harbor wording' },
      { label: 'CISA · Vulnerability Disclosure Policy guidance', url: 'https://www.cisa.gov/resources-tools/resources/vulnerability-disclosure-policy-template', note: 'US-gov public domain · what a good policy contains' },
    ] },
    { t: 'quiz', q: 'Why copy the policy text and the date into your notes?', options: ['It looks professional', 'Disputes are judged by the policy as it stood when you tested', 'It speeds up scanning', 'It is required by every platform'], answer: 1, why: 'Scope changes over time. Your authorization is whatever the policy said on the day you acted, so preserve that evidence.' },
  ],

  'path-program-selection': [
    { t: 'h', v: 'Match the program to your current skill' },
    { t: 'p', v: 'The best first program is not the one with the biggest payouts; it is the one you can actually finish. A finishable program has a readable policy, a web application you can reach in a browser, and a way to create several test accounts so you can compare what different roles are allowed to do.' },
    { t: 'p', v: 'Vulnerability disclosure programs (VDPs) usually pay nothing but rarely ban techniques harshly, which makes them forgiving places to learn. Paid bug bounty programs raise the stakes and the competition. Starting on a VDP lets you build a clean report history before money is involved.' },
    { t: 'cards', v: [
      { icon: 'book', title: 'Readable policy', v: 'You can restate the scope and rules in one sentence.' },
      { icon: 'globe', title: 'Reachable app', v: 'A real feature set loads in your browser without special access.' },
      { icon: 'key', title: 'Role variety', v: 'You can register at least two accounts to test authorization.' },
    ] },
    { t: 'term', title: 'Sketch a program before committing to it', lines: [
      { k: 'cmd', v: 'mkdir -p ~/hunts/acme && cd ~/hunts/acme' },
      { k: 'cmd', v: 'printf "type: VDP\\nscope: app.example.test\\naccounts: alice, bob\\nnotes: refund flow looks complex\\n" > overview.md' },
      { k: 'ok', v: 'overview.md created' },
    ] },
    { t: 'note', kind: 'tip', v: 'Depth beats breadth early. One application you understand well produces better findings than ten you have only skimmed.' },
    { t: 'sources', v: [
      { label: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · the methodology to apply once you pick a target' },
      { label: 'HackerOne · Disclosure guidelines', url: 'https://www.hackerone.com/disclosure-guidelines', note: 'Vendor docs · how programs expect researchers to behave' },
    ] },
    { t: 'quiz', q: 'Why start on a vulnerability disclosure program (VDP)?', options: ['They pay the most', 'They are more forgiving while you build a clean report history', 'They have no scope', 'They allow any technique'], answer: 1, why: 'VDPs let you practice reporting and scope discipline with lower stakes before joining competitive paid programs.' },
  ],

  'path-lab': [
    { t: 'h', v: 'Learn the mechanics where mistakes are free' },
    { t: 'p', v: 'Never learn a new attack on a real program. Intentionally vulnerable applications exist precisely so you can practice command injection, cross-site scripting, and access-control bypasses without hurting anyone. Once you can reproduce a class of bug in the lab, you know what safe evidence looks like before you ever raise a hypothesis on a live target.' },
    { t: 'p', v: 'OWASP Juice Shop is a modern single-page shop full of deliberate flaws, and it runs locally in one command. PortSwigger Web Security Academy provides free, hosted labs with step-by-step solutions. Between them you can cover most of the web weakness classes in this path.' },
    { t: 'term', title: 'Run OWASP Juice Shop locally with Docker', lines: [
      { k: 'cmd', v: 'docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop' },
      { k: 'out', v: 'info: Server listening on port 3000' },
      { k: 'ok', v: 'open http://localhost:3000 in your practice browser profile' },
      { k: 'warn', v: 'bound to 127.0.0.1 only: keep the deliberately vulnerable app off your network' },
    ] },
    { t: 'steps', v: [
      { title: 'Isolate the browser', v: 'Use a dedicated browser profile so lab cookies never mix with real programs.' },
      { title: 'Record what works', v: 'Save the exact request that proves each lab so it becomes a report template.' },
      { title: 'Repeat from memory', v: 'Redo a lab without the solution to confirm you understand the mechanism.' },
    ] },
    { t: 'note', kind: 'warn', v: 'Bind lab containers to localhost. A vulnerable app exposed to your LAN is a real risk to you and anyone on the network.' },
    { t: 'sources', v: [
      { label: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: 'MIT · the reference vulnerable web app' },
      { label: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', note: 'Free hosted labs with worked solutions' },
    ] },
    { t: 'quiz', q: 'Why practice new techniques in a local lab first?', options: ['Labs pay bounties', 'You learn safe evidence and mechanics before touching a live, in-scope target', 'It is faster than reading', 'Real programs require it'], answer: 1, why: 'Labs let you fail harmlessly, so by the time you test a real target you already know what a minimal, non-destructive proof looks like.' },
  ],

  'path-note-taking': [
    { t: 'h', v: 'Notes are the difference between luck and skill' },
    { t: 'p', v: 'Every experienced hunter keeps structured notes, because memory does not scale across dozens of endpoints and roles. Good notes let you pick up exactly where you left off, avoid re-testing the same thing, and turn a confirmed bug into a report in minutes instead of hours.' },
    { t: 'p', v: 'Write facts, not feelings. "This looks weird" is not a note; "account-B received a 200 and the invoice PDF for an object owned by account-A" is. The second version is already half a report.' },
    { t: 'table', head: ['Note field', 'Example'], rows: [
      ['Asset', 'app.example.test'],
      ['Endpoint', 'GET /api/invoices/{id}'],
      ['Roles', 'alice (owner), bob (other tenant)'],
      ['Expected', 'bob receives 403'],
      ['Observed', 'bob received 200 with alice\'s invoice'],
      ['Next test', 'confirm with a fresh object created by alice'],
    ] },
    { t: 'term', title: 'A grep-able note file beats a perfect memory', lines: [
      { k: 'cmd', v: 'grep -r "403" ~/hunts/acme/notes/' },
      { k: 'out', v: 'invoices.md: expected: bob receives 403' },
      { k: 'out', v: 'projects.md: confirmed: role change returns 403 correctly' },
    ] },
    { t: 'note', kind: 'tip', v: 'Timestamp everything. A request timestamp lets a triager correlate your test with their server logs and reproduce it quickly.' },
    { t: 'sources', v: [
      { label: 'OWASP Web Security Testing Guide · Reporting', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · what evidence a finding needs' },
      { label: 'CVSS v4.0 specification', url: 'https://www.first.org/cvss/v4-0/specification-document', note: 'FIRST · the fields you will later need to justify severity' },
    ] },
    { t: 'quiz', q: 'Which note is most useful in a report?', options: ['"Auth feels broken here"', '"bob got 200 and alice\'s invoice for GET /api/invoices/91 at 14:03 UTC"', '"Try harder tomorrow"', '"Interesting endpoint"'], answer: 1, why: 'A precise fact with role, response, object, and time is reproducible; a hunch is not.' },
  ],

  'path-passive-recon': [
    { t: 'h', v: 'See the estate before you knock on any door' },
    { t: 'p', v: 'Passive reconnaissance means learning about a target using sources that do not send traffic to the target itself. Certificate transparency logs, public code repositories, search engines, and web archives already hold a surprising amount of an organization\'s footprint. Building an inventory from these first means your later, active testing is focused and quiet.' },
    { t: 'p', v: 'The point of passive recon is an authorized asset inventory, not a vulnerability. Record where each hostname came from and whether it is in scope; an interesting subdomain that is out of scope is a note, not a target.' },
    { t: 'visual', id: 'recon-funnel', caption: 'Passive sources feed a broad candidate list; scope filtering narrows it to what you may actually test.' },
    { t: 'term', title: 'Certificate transparency reveals in-scope hostnames', lines: [
      { k: 'cmd', v: 'curl -s "https://crt.sh/?q=%25.example.test&output=json" | jq -r ".[].name_value" | sort -u' },
      { k: 'out', v: 'app.example.test' },
      { k: 'out', v: 'api.example.test' },
      { k: 'out', v: 'staging.example.test' },
      { k: 'ok', v: 'tag each host with source=crt.sh and confirm against scope before any active request' },
    ] },
    { t: 'list', v: ['Normalize names into buckets: app, API, admin, mobile, staging.', 'Record the source for each discovery so it is auditable.', 'Keep "discovered" strictly separate from "vulnerable".'] },
    { t: 'note', kind: 'info', v: 'Passive recon touches third-party services, not the target. It is quiet, but you must still respect those services\' terms and rate limits.' },
    { t: 'sources', v: [
      { label: 'crt.sh · Certificate transparency search', url: 'https://crt.sh/', note: 'Public CT log front-end for subdomain discovery' },
      { label: 'OWASP WSTG · Information gathering', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · structured recon methodology' },
      { label: 'ProjectDiscovery · subfinder docs', url: 'https://docs.projectdiscovery.io/tools/subfinder/overview', note: 'MIT · passive subdomain enumeration tool' },
    ] },
    { t: 'quiz', q: 'What is the deliverable of passive recon?', options: ['A list of confirmed vulnerabilities', 'An authorized, source-tagged asset inventory', 'A completed report', 'A port scan of every host'], answer: 1, why: 'Passive recon produces an inventory you can trust and audit; vulnerabilities come later, only against in-scope assets.' },
  ],

  'path-active-mapping': [
    { t: 'h', v: 'Map the application the way a real user would' },
    { t: 'p', v: 'Active mapping begins when you have confirmed scope. Browse the application as an ordinary user: register, log in, fill your profile, run a search, upload a file, look at billing. As you go, record every feature and every request, because the application\'s real attack surface is the set of things a legitimate user can actually reach.' },
    { t: 'p', v: 'Keep interaction gentle. You are describing the terrain, not stress-testing it. Slow, deliberate browsing with a proxy running preserves availability and still captures everything you need.' },
    { t: 'cards', v: [
      { icon: 'globe', title: 'Web flows', v: 'Registration, profile, search, uploads, billing, support tickets.' },
      { icon: 'code', title: 'API flows', v: 'Documented routes, version prefixes, object IDs, and error shapes.' },
      { icon: 'lock', title: 'Trust boundaries', v: 'Invitations, role changes, exports, and approval steps.' },
    ] },
    { t: 'term', title: 'Confirm a host is in scope and responsive before mapping', lines: [
      { k: 'cmd', v: 'curl -sI https://app.example.test/ | head -n 1' },
      { k: 'out', v: 'HTTP/2 200' },
      { k: 'cmd', v: 'curl -s https://app.example.test/api/health' },
      { k: 'out', v: '{"status":"ok","version":"v3"}' },
      { k: 'ok', v: 'proxy on, browse features slowly, let the proxy build the sitemap' },
    ] },
    { t: 'note', kind: 'warn', v: 'Favor low-rate, documented interaction. Preserving normal availability is part of acting in good faith.' },
    { t: 'sources', v: [
      { label: 'MDN · An overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', note: 'CC BY-SA · understand the requests you are capturing' },
      { label: 'PortSwigger · Using Burp to map a site', url: 'https://portswigger.net/burp/documentation/desktop/getting-started', note: 'Vendor docs · building a sitemap with a proxy' },
    ] },
    { t: 'quiz', q: 'Why prefer slow, normal browsing during mapping?', options: ['It finds more bugs automatically', 'It captures the real reachable surface while preserving availability', 'It bypasses authentication', 'It avoids using a proxy'], answer: 1, why: 'Gentle, user-like interaction maps what legitimate users can reach without risking the target\'s stability.' },
  ],

  'path-content-discovery': [
    { t: 'h', v: 'Find hidden routes without becoming noise' },
    { t: 'p', v: 'Content discovery looks for paths and files the navigation does not link to: old admin panels, backup files, debug endpoints, and forgotten API versions. Done well, it surfaces real attack surface. Done carelessly, it floods the target with requests, trips rate limits, and can breach the program\'s rules.' },
    { t: 'p', v: 'Start small and relevant. A short wordlist tuned to the technology you already observed beats a giant generic list, both for signal and for courtesy. Review interesting responses by hand before you scale anything up.' },
    { t: 'visual', id: 'fuzz-wordlist', caption: 'A focused wordlist plus manual review of standout responses beats brute volume.' },
    { t: 'term', title: 'A small, low-rate discovery pass (only if the policy allows it)', lines: [
      { k: 'cmd', v: 'ffuf -u https://app.example.test/FUZZ -w common-small.txt -rate 20 -mc 200,301,403' },
      { k: 'out', v: '/api                    [Status: 301]' },
      { k: 'out', v: '/backup                 [Status: 403]' },
      { k: 'warn', v: 'stop and review manually; a 403 on /backup is a lead, not a finding' },
    ] },
    { t: 'table', head: ['Response', 'What it suggests', 'Next step'], rows: [
      ['200 on undocumented path', 'A live, unlinked surface', 'Inspect manually, note it'],
      ['403 on a named path', 'Something exists but is protected', 'Record; do not attack access control blindly'],
      ['Thousands of 404s', 'Wordlist noise', 'Shrink the list; this is not value'],
    ] },
    { t: 'note', kind: 'warn', v: 'High-volume discovery, credential attacks, and aggressive scans are off-limits unless the policy explicitly permits them. Respect rate limits and halt on any instability.' },
    { t: 'sources', v: [
      { label: 'OWASP WSTG · Review Webserver Metafiles & content', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · content discovery techniques' },
      { label: 'ffuf documentation', url: 'https://github.com/ffuf/ffuf', note: 'MIT · rate-limited web fuzzing tool' },
    ] },
    { t: 'quiz', q: 'Why prefer a small, technology-specific wordlist?', options: ['It guarantees a finding', 'Better signal and lower load than a giant generic list', 'It bypasses rate limits', 'It avoids 403 responses'], answer: 1, why: 'A focused list produces reviewable results and respects the target; volume alone is noise, not value.' },
  ],

  'path-attack-surface': [
    { t: 'h', v: 'Turn your map into hypotheses' },
    { t: 'p', v: 'An attack-surface map arranges everything you have learned so the gaps become obvious. Put the actors (roles) on one side, the data objects in the middle, and the actions on the other. The most valuable questions live in the spaces between: which actor can perform which action on which object, and does the server actually enforce it?' },
    { t: 'p', v: 'This model turns aimless clicking into testable hypotheses. Instead of "let me poke around," you get "can a member role delete a project they do not own?" — a specific, authorized question you can answer with two test accounts.' },
    { t: 'visual', id: 'auth-vs-authz', caption: 'Authentication proves who you are; authorization decides what you may do. Most high-value bugs live in the second.' },
    { t: 'table', head: ['Object', 'Actors', 'High-value action', 'Hypothesis'], rows: [
      ['Invoice', 'Owner, finance admin', 'Read / export / refund', 'Can a non-owner export it?'],
      ['Project', 'Member, owner', 'Invite / change role / delete', 'Can a member change roles?'],
      ['API token', 'User, admin', 'Create / rotate / revoke', 'Can a user revoke another\'s token?'],
    ] },
    { t: 'term', title: 'Capture one baseline request per object/action pair', lines: [
      { k: 'cmd', v: 'curl -s -H "Authorization: Bearer $ALICE" https://api.example.test/projects/42' },
      { k: 'out', v: '{"id":42,"owner":"alice","role":"owner"}' },
      { k: 'ok', v: 'baseline saved; later replay as bob to test the ownership boundary' },
    ] },
    { t: 'note', kind: 'tip', v: 'The best hypotheses are small and falsifiable. If you cannot state the expected and observed result in one line each, refine the question first.' },
    { t: 'sources', v: [
      { label: 'OWASP · Authorization Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html', note: 'CC BY-SA · how access control should work' },
      { label: 'OWASP Top 10 · A01 Broken Access Control', url: 'https://owasp.org/Top10/A01_2021-Broken_Access_Control/', note: 'CC BY-SA · the most common high-impact class' },
    ] },
    { t: 'quiz', q: 'What does an attack-surface map help you produce?', options: ['A list of tools to run', 'Small, falsifiable hypotheses about actor/object/action gaps', 'A severity score', 'A finished report'], answer: 1, why: 'Mapping actors, objects, and actions exposes the enforcement gaps you can test with precise, authorized hypotheses.' },
  ],

  'path-inputs': [
    { t: 'h', v: 'Injection is an interpreter confusion problem' },
    { t: 'p', v: 'Every injection bug shares one root cause: data supplied by a user is accidentally treated as instructions by some interpreter — a SQL engine, an OS shell, an HTML parser, or a template engine. To find or prevent injection, first identify the interpreter that will process your input, then reason about how that interpreter separates code from data.' },
    { t: 'p', v: 'Early probes should establish a signal, not extract data. A single quote that changes a response, or a math expression that gets evaluated, tells you the boundary is weak. That signal alone — captured in your own lab — is enough to reason about the bug before any deeper testing.' },
    { t: 'cards', v: [
      { icon: 'server', title: 'SQL', v: 'Parameterized queries keep values out of the query grammar.' },
      { icon: 'terminal', title: 'OS shell', v: 'Argument arrays and allowlists avoid shell parsing entirely.' },
      { icon: 'code', title: 'HTML/JS', v: 'Context-aware output encoding keeps data from becoming markup.' },
    ] },
    { t: 'code', lang: 'sql', v: '-- vulnerable: value concatenated into the query string\n"SELECT * FROM users WHERE email = \'" + email + "\'"\n\n-- safe: value bound as a parameter, never parsed as SQL\n"SELECT * FROM users WHERE email = ?"  // bind [email]' },
    { t: 'note', kind: 'info', v: 'The safest designs make injection structurally impossible: the interpreter is told which part is code up front, so data can never change the grammar.' },
    { t: 'sources', v: [
      { label: 'OWASP · SQL Injection Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html', note: 'CC BY-SA · parameterization patterns' },
      { label: 'OWASP · Injection Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html', note: 'CC BY-SA · cross-interpreter guidance' },
    ] },
    { t: 'quiz', q: 'What is the common root cause of all injection bugs?', options: ['Slow servers', 'User data is interpreted as code by some interpreter', 'Weak passwords', 'Missing HTTPS'], answer: 1, why: 'Injection happens when an interpreter fails to keep user-supplied data separate from its instructions.' },
    { t: 'quiz', q: 'What is the goal of a first injection probe?', options: ['Extract the whole database', 'Establish a harmless signal that the boundary is weak', 'Crash the server', 'Delete a table'], answer: 1, why: 'A minimal, non-destructive signal is enough to reason about the bug; data extraction is never the goal of a probe.' },
  ],

  'path-command-injection': [
    { t: 'h', v: 'When application data reaches the shell' },
    { t: 'p', v: 'Command injection happens when application-controlled input is concatenated into a string that the operating system then executes as a command. Because a shell interprets characters like semicolons, pipes, and backticks, a value that was meant to be a filename can smuggle in extra commands. The reliable fix is to never hand the shell a string to parse in the first place.' },
    { t: 'p', v: 'Recognizing the pattern matters more than any payload. Any feature that pings a host, converts a file, generates a thumbnail, or runs a system utility is worth understanding. The defensive lesson is the same everywhere: pass data as discrete arguments to a program, not as text inside a shell command line.' },
    { t: 'visual', id: 'command-safety', caption: 'Data should arrive as an argument to a program, never be concatenated into a shell command line.' },
    { t: 'code', lang: 'python', v: '# vulnerable: user input parsed by a shell\nimport os\nos.system("ping -c 1 " + host)   # host="8.8.8.8; rm -rf /"\n\n# safe: no shell, host is a single argument\nimport subprocess\nsubprocess.run(["ping", "-c", "1", host], shell=False)' },
    { t: 'table', head: ['Safer design', 'Why it helps'], rows: [
      ['Argument-array process API', 'Data never touches shell syntax'],
      ['Strict allowlist', 'Only known-good values are accepted'],
      ['Least-privilege service user', 'Limits impact if a flaw slips through'],
      ['Structured logging', 'Unexpected input becomes visible'],
    ] },
    { t: 'note', kind: 'warn', v: 'Do not run command-execution payloads against live targets. Study the mechanism in your own lab; on a real program, demonstrate only what the policy explicitly permits, with a non-destructive proof.' },
    { t: 'sources', v: [
      { label: 'OWASP · OS Command Injection Defense Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html', note: 'CC BY-SA · avoiding shell interpretation' },
      { label: 'MITRE · CWE-78 OS Command Injection', url: 'https://cwe.mitre.org/data/definitions/78.html', note: 'MITRE · the canonical weakness definition' },
    ] },
    { t: 'quiz', q: 'What is the most reliable fix for command injection?', options: ['Escaping every special character by hand', 'Passing data as arguments and avoiding a shell entirely', 'Blocking the semicolon character', 'Running as root for reliability'], answer: 1, why: 'If the shell never parses the input, there is no command line for an attacker to break out of.' },
  ],

  'path-xss': [
    { t: 'h', v: 'Keep untrusted content from becoming browser code' },
    { t: 'p', v: 'Cross-site scripting (XSS) occurs when an application lets untrusted input reach a place where the browser will execute it as script. The fix is context-aware output encoding: the same value must be encoded differently depending on whether it lands in HTML text, an attribute, a URL, or a script block. A Content Security Policy adds a second layer by restricting where scripts may come from.' },
    { t: 'p', v: 'To analyze XSS, trace a value from where it enters to where it is rendered — the sink. Reflected XSS bounces straight back in a response; stored XSS is saved and served to others later; DOM-based XSS never leaves the browser, flowing through client-side JavaScript. Knowing which one you are looking at shapes both the proof and the impact you describe.' },
    { t: 'visual', id: 'xss-flow', caption: 'The decisive question: does untrusted input cross into an executable browser context?' },
    { t: 'table', head: ['Type', 'Where it lives', 'Typical impact'], rows: [
      ['Reflected', 'Echoed in the immediate response', 'Requires a crafted link to a victim'],
      ['Stored', 'Saved server-side, served to others', 'Hits every viewer of the page'],
      ['DOM-based', 'Client-side JS sink', 'No server round-trip needed'],
    ] },
    { t: 'code', lang: 'html', v: '<!-- harmless lab proof: confirms an executable context, no payload weaponization -->\n<img src=x onerror="console.log(\'xss-context-confirmed\')">' },
    { t: 'note', kind: 'warn', v: 'Use a benign proof (an alert or a console log) only in an authorized environment, and never target real users\' sessions or data.' },
    { t: 'sources', v: [
      { label: 'OWASP · XSS Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html', note: 'CC BY-SA · context-aware encoding rules' },
      { label: 'MDN · Content Security Policy (CSP)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP', note: 'CC BY-SA · defense-in-depth for scripts' },
      { label: 'PortSwigger Academy · Cross-site scripting', url: 'https://portswigger.net/web-security/cross-site-scripting', note: 'Free labs covering each XSS type' },
    ] },
    { t: 'quiz', q: 'Which XSS type is served to other users from server storage?', options: ['Reflected', 'Stored', 'DOM-based', 'None of these'], answer: 1, why: 'Stored XSS persists on the server and executes for every user who views the affected page, usually giving it the widest impact.' },
    { t: 'quiz', q: 'What is the primary server-side defense against XSS?', options: ['A faster CDN', 'Context-aware output encoding, with CSP as defense-in-depth', 'Longer passwords', 'Disabling cookies'], answer: 1, why: 'Encoding output for the exact rendering context stops data from becoming code; CSP limits damage if something slips through.' },
  ],

  'path-authz': [
    { t: 'h', v: 'Prove access control with a two-account matrix' },
    { t: 'p', v: 'Broken access control is the most common high-impact web weakness, and it is best tested methodically rather than by guessing IDs. The technique is a matrix: create authorized accounts in different roles, create a harmless object you own, capture the normal request, then replay that exact request as a different account to see whether the server enforces ownership.' },
    { t: 'p', v: 'An insecure direct object reference (IDOR) is this pattern at the object level: the server trusts an identifier from the client and skips the "does this user own this object?" check. A clean proof compares two accounts you control and shows a missing server-side authorization check — nothing more.' },
    { t: 'visual', id: 'idor-flow', caption: 'A strong proof replays one account\'s request as another and shows the server skipping the ownership check.' },
    { t: 'steps', v: [
      { title: 'Create two identities', v: 'alice owns object 42; bob is a separate account you also control.' },
      { title: 'Capture the baseline', v: 'Record alice\'s successful, authorized request to object 42.' },
      { title: 'Replay as bob', v: 'Send the same request with bob\'s session; expect 403, observe the result.' },
    ] },
    { t: 'term', title: 'The exact object/action test, both accounts yours', lines: [
      { k: 'cmd', v: 'curl -s -o /dev/null -w "%{http_code}\\n" -H "Cookie: session=$BOB" https://app.example.test/api/invoices/42' },
      { k: 'out', v: '200' },
      { k: 'err', v: 'expected 403 for bob on alice-owned invoice 42 -> missing authorization check' },
    ] },
    { t: 'note', kind: 'warn', v: 'Only access objects you created under accounts you control. Never read another real user\'s data to "confirm" a bug — the missing-check signal is the finding.' },
    { t: 'sources', v: [
      { label: 'OWASP · Authorization Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html', note: 'CC BY-SA · enforcing access control server-side' },
      { label: 'PortSwigger Academy · Access control', url: 'https://portswigger.net/web-security/access-control', note: 'Free IDOR and access-control labs' },
    ] },
    { t: 'quiz', q: 'How do you prove an IDOR ethically?', options: ['Enumerate real users\' IDs', 'Replay your own baseline request as a second account you control', 'Download all records', 'Guess admin passwords'], answer: 1, why: 'Two accounts you own plus a harmless object you created demonstrate the missing server-side check without touching anyone else\'s data.' },
  ],

  'path-api': [
    { t: 'h', v: 'APIs expose the same rules with fewer guardrails' },
    { t: 'p', v: 'Web applications increasingly push their logic through APIs, and the UI often hides checks that the API does not actually enforce. Comparing the documented contract — which fields exist, which are read-only, who owns what — against the server\'s real behavior reveals places where the server trusts a client-supplied object, role, or field it should have controlled itself.' },
    { t: 'p', v: 'Two API-specific patterns recur. Broken object-level authorization is IDOR over an API: the endpoint returns an object without checking ownership. Mass assignment is the server binding client JSON straight onto a model, letting a caller set a field like "role":"admin" that the UI never exposes.' },
    { t: 'visual', id: 'api-layers', caption: 'A request passes through routing, authentication, and authorization before the data layer; a gap in any layer becomes a bug.' },
    { t: 'code', lang: 'json', v: "// documented, expected update body\n{ \"displayName\": \"Alice\" }\n\n// mass-assignment probe (your own test account): does the server accept extra fields?\n{ \"displayName\": \"Alice\", \"role\": \"admin\", \"accountId\": 1 }" },
    { t: 'table', head: ['Question', 'Safe evidence'], rows: [
      ['Who owns this object?', 'Two test accounts plus an object you created'],
      ['Which fields are server-controlled?', 'Documented response vs. fields the server accepts'],
      ['What changes state?', 'A reversible action performed in your own account'],
    ] },
    { t: 'note', kind: 'tip', v: 'Read the API docs and the client JavaScript together. The gap between what is documented and what the server accepts is where many API bugs hide.' },
    { t: 'sources', v: [
      { label: 'OWASP API Security Top 10 (2023)', url: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/', note: 'CC BY-SA · BOLA, mass assignment, and more' },
      { label: 'OWASP · Mass Assignment Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html', note: 'CC BY-SA · binding client data safely' },
    ] },
    { t: 'quiz', q: 'What is mass assignment?', options: ['Sending many requests at once', 'The server binding client-supplied fields onto a model, including ones it should control', 'Assigning many testers to a program', 'Bulk-editing the UI'], answer: 1, why: 'Mass assignment lets a caller set protected fields, like a role, because the server trusts the incoming object wholesale.' },
  ],

  'path-session': [
    { t: 'h', v: 'Bugs hide in the handoffs between steps' },
    { t: 'p', v: 'Authentication is the whole lifecycle of an identity: signup, email verification, login, password reset, role change, logout, and account deletion. Each step may be sound on its own, yet the handoff between two of them can leak an account. Writing out the intended state machine before testing converts vague suspicion into a precise, authorized hypothesis.' },
    { t: 'p', v: 'Password reset is a classic example. A reset token that does not expire, is not bound to the requesting user, or is guessable turns "forgot password" into "take over account." The finding is not the odd-looking token — it is a reproducible path to an unauthorized account outcome.' },
    { t: 'visual', id: 'auth-vs-authz', caption: 'Authentication answers who you are; session management keeps that answer trustworthy over time.' },
    { t: 'table', head: ['Session control', 'What to verify'], rows: [
      ['Reset tokens', 'Single-use, expiring, bound to one user'],
      ['Session cookies', 'HttpOnly, Secure, SameSite set appropriately'],
      ['Logout', 'Server-side invalidation, not just a client delete'],
      ['Role change', 'Old sessions re-evaluated against new privileges'],
    ] },
    { t: 'note', kind: 'tip', v: 'Sketch the state machine first. "Maybe MFA can be skipped" becomes "after step 3, does re-posting step 2 grant a verified session?" — a hypothesis you can test cleanly.' },
    { t: 'sources', v: [
      { label: 'OWASP · Session Management Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html', note: 'CC BY-SA · cookie and session lifecycle controls' },
      { label: 'OWASP · Forgot Password Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html', note: 'CC BY-SA · safe reset design' },
    ] },
    { t: 'quiz', q: 'Why write the intended state machine before testing auth?', options: ['It is required by policy', 'It converts vague hunches into precise, testable, authorized hypotheses', 'It replaces the need for test accounts', 'It scores severity automatically'], answer: 1, why: 'A written state machine shows exactly which handoff to probe and what the expected versus observed outcome should be.' },
  ],

  'path-business-logic': [
    { t: 'h', v: 'Use valid features in invalid ways' },
    { t: 'p', v: 'Business-logic flaws do not rely on malformed input; they abuse legitimate features used in an order, quantity, or combination the designer never anticipated. There is no scanner signature for "the discount can be applied twice" — you find these by modeling the intended flow and then deliberately violating one assumption at a time, using your own test data.' },
    { t: 'p', v: 'Because each application\'s logic is unique, these bugs are often both high-impact and low-competition. The discipline is to change exactly one assumption per test so that when something breaks, you know precisely why.' },
    { t: 'cards', v: [
      { icon: 'award', title: 'Promotions', v: 'Can a benefit apply outside its intended condition, or more than once?' },
      { icon: 'layers', title: 'Workflows', v: 'Can a confirmation or approval step be skipped or replayed?' },
      { icon: 'network', title: 'Concurrency', v: 'Do two near-simultaneous requests produce an impossible state?' },
    ] },
    { t: 'term', title: 'A race-condition sketch, in your own test account', lines: [
      { k: 'cmd', v: '# fire two redemptions of a single-use voucher near-simultaneously (lab / own account)' },
      { k: 'cmd', v: 'curl -s -X POST .../redeem -d code=TEST123 & curl -s -X POST .../redeem -d code=TEST123 &' },
      { k: 'out', v: '{"status":"applied"}' },
      { k: 'out', v: '{"status":"applied"}' },
      { k: 'warn', v: 'single-use voucher applied twice -> possible check/apply race; document the impossible state' },
    ] },
    { t: 'note', kind: 'info', v: 'State the business rule you believe exists, then design the smallest test that would violate it. The rule is your oracle.' },
    { t: 'sources', v: [
      { label: 'OWASP WSTG · Testing for Business Logic', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · logic-flaw methodology' },
      { label: 'PortSwigger Academy · Business logic vulnerabilities', url: 'https://portswigger.net/web-security/logic-flaws', note: 'Free labs on assumption abuse' },
    ] },
    { t: 'quiz', q: 'What defines a business-logic vulnerability?', options: ['Malformed input crashing the server', 'Abusing valid features in an unintended order, quantity, or combination', 'A missing HTTPS certificate', 'A slow database query'], answer: 1, why: 'Logic flaws use legitimate functionality in ways the designer never expected, so they evade signature-based tools.' },
  ],

  'path-ssrf': [
    { t: 'h', v: 'When the server fetches on your behalf' },
    { t: 'p', v: 'Server-side request forgery (SSRF) arises wherever a feature makes the server fetch a URL a user supplied — link previews, document importers, webhooks, image proxies. If the server does not restrict the destination, an attacker can aim those requests at internal services or a cloud metadata endpoint that are unreachable from the outside, turning a helpful feature into a pivot into the internal network.' },
    { t: 'p', v: 'Cloud metadata services are a common SSRF target because they can hand out temporary credentials to anything that can reach them. This is exactly why you must never point a real program\'s fetch feature at internal or metadata addresses without explicit authorization — you could expose live secrets.' },
    { t: 'visual', id: 'ssrf-flow', caption: 'A fetch feature can turn an outbound request into an internal-network request the attacker could never make directly.' },
    { t: 'table', head: ['SSRF defense', 'Why it works'], rows: [
      ['Allowlist destinations', 'Only known-good hosts can be fetched'],
      ['Block internal ranges & metadata IPs', 'Stops pivots to 169.254.169.254 and RFC1918'],
      ['Resolve then validate the IP', 'Defeats DNS-rebinding tricks'],
      ['Drop redirects to new hosts', 'Prevents redirect-based scope escapes'],
    ] },
    { t: 'note', kind: 'warn', v: 'Validate blind SSRF only with the program\'s approved out-of-band collaborator or a server you control. Never query cloud metadata or internal addresses without explicit written permission.' },
    { t: 'sources', v: [
      { label: 'OWASP · SSRF Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html', note: 'CC BY-SA · destination validation patterns' },
      { label: 'PortSwigger Academy · SSRF', url: 'https://portswigger.net/web-security/ssrf', note: 'Free labs, including safe blind-SSRF detection' },
    ] },
    { t: 'quiz', q: 'Why is a cloud metadata endpoint a sensitive SSRF target?', options: ['It is slow', 'It can return temporary credentials to anything that reaches it', 'It blocks all requests', 'It only serves HTML'], answer: 1, why: 'Metadata services may hand out live credentials, so hitting one without authorization can leak real secrets.' },
  ],

  'path-validation': [
    { t: 'h', v: 'Prove exactly enough, then stop' },
    { t: 'p', v: 'Validation is the discipline of demonstrating that a security property failed using the smallest possible proof, and then stopping. Extra exploitation rarely strengthens a report and often crosses a line — reading real data, affecting real users, or destabilizing the service. The moment the missing control is clearly shown, your job is to document, not to escalate.' },
    { t: 'p', v: 'Everything in your proof should be something you control: accounts you registered, objects you created, files you uploaded, and callbacks to servers you own. Redact secrets and personal data from evidence before it ever leaves your machine.' },
    { t: 'list', v: [
      'Use accounts, objects, files, and callbacks you control.',
      'Redact tokens, secrets, and personal data from every screenshot and request.',
      'Record exact timestamps, roles, and expected versus observed behavior.',
      'Stop the instant the security property is demonstrated.',
    ] },
    { t: 'term', title: 'Capture a minimal, self-contained proof', lines: [
      { k: 'cmd', v: 'curl -s -D - -H "Cookie: session=$BOB" https://app.example.test/api/invoices/42 -o /dev/null' },
      { k: 'out', v: 'HTTP/2 200' },
      { k: 'ok', v: 'one request, one response code: enough to show the missing ownership check' },
    ] },
    { t: 'note', kind: 'warn', v: 'More data is not a better proof. Downloading records or chaining destructive steps turns a clean finding into potential harm and a rules violation.' },
    { t: 'sources', v: [
      { label: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · evidence standards for findings' },
      { label: 'disclose.io · Researcher best practices', url: 'https://disclose.io/', note: 'CC0 · good-faith validation and disclosure norms' },
    ] },
    { t: 'quiz', q: 'When should you stop validating a finding?', options: ['After extracting as much data as possible', 'As soon as the failed security property is clearly demonstrated', 'Only after admin access', 'When the program replies'], answer: 1, why: 'The minimal proof that shows the control failed is the goal; going further adds risk, not value.' },
  ],

  'path-severity': [
    { t: 'h', v: 'Severity is an argument, not a demand' },
    { t: 'p', v: 'Severity communicates realistic impact to a triager who must prioritize. It is a reasoned story — affected asset, preconditions, attacker capability, affected users, and the concrete security outcome — not a score you assert to win a higher payout. Scoring frameworks like CVSS give a shared vocabulary, but the evidence and the business consequence are what carry the argument.' },
    { t: 'p', v: 'Always separate what you demonstrated from what you believe is plausible. A triager trusts a report that says "I proved X; I suspect Y may follow" far more than one that inflates a proof into a worst-case claim.' },
    { t: 'visual', id: 'severity-scale', caption: 'Use severity as a communication aid; evidence and business consequence do the real work.' },
    { t: 'table', head: ['CVSS band', 'Rough score', 'Typical example'], rows: [
      ['Critical', '9.0-10.0', 'Unauthenticated remote code execution'],
      ['High', '7.0-8.9', 'IDOR exposing other users\' private data'],
      ['Medium', '4.0-6.9', 'Stored XSS requiring user interaction'],
      ['Low', '0.1-3.9', 'Verbose error leaking non-sensitive detail'],
    ] },
    { t: 'note', kind: 'tip', v: 'Justify each CVSS metric in one line. "Attack Vector: Network — reachable from the public internet" is far more persuasive than a bare vector string.' },
    { t: 'sources', v: [
      { label: 'CVSS v4.0 specification', url: 'https://www.first.org/cvss/v4-0/specification-document', note: 'FIRST · the scoring metrics and their meaning' },
      { label: 'CVSS v4.0 calculator', url: 'https://www.first.org/cvss/calculator/4-0', note: 'FIRST · derive and share a score with a vector' },
    ] },
    { t: 'quiz', q: 'What should a severity argument always separate?', options: ['Screenshots from text', 'Demonstrated impact from plausible impact', 'The title from the summary', 'The URL from the date'], answer: 1, why: 'Triagers trust reports that clearly distinguish what was proven from what might follow, so keep those two apart.' },
  ],

  'path-report': [
    { t: 'h', v: 'Write so a stranger can reproduce it' },
    { t: 'p', v: 'A report\'s job is to let someone who has never seen your target reproduce the issue, understand its impact, and route it — fast. Lead with the outcome in plain language, then give a narrow, numbered path from a clean account to the proof. Reproducibility is the single quality that most determines whether a report is triaged quickly or bounced back for clarification.' },
    { t: 'p', v: 'Structure beats prose. A consistent template — summary, prerequisites, steps, impact, remediation direction — lets a triager find each piece where they expect it, which shortens the time to a decision on your report.' },
    { t: 'steps', v: [
      { title: 'Title & summary', v: 'State the weakness, location, and outcome in one or two sentences.' },
      { title: 'Prerequisites', v: 'Name the test-account roles and any harmless setup required.' },
      { title: 'Steps & evidence', v: 'Numbered actions, sanitized requests, annotated screenshots.' },
      { title: 'Impact & fix direction', v: 'Who is affected, and the server-side control that would prevent it.' },
    ] },
    { t: 'code', lang: 'markdown', v: '## Summary\nIDOR in GET /api/invoices/{id} lets any authenticated user read another tenant\'s invoice.\n\n## Prerequisites\nTwo accounts you provide: alice (owns invoice 42), bob (separate tenant).\n\n## Steps\n1. As alice, open invoice 42 and note the request.\n2. Replay the same request with bob\'s session.\n3. Observed: HTTP 200 with alice\'s invoice. Expected: 403.\n\n## Impact\nCross-tenant data exposure. Fix: enforce ownership server-side on every object fetch.' },
    { t: 'note', kind: 'tip', v: 'Include a remediation direction, not a demand. "Enforce ownership checks server-side" helps the team and shows you understand the root cause.' },
    { t: 'sources', v: [
      { label: 'OWASP WSTG · Reporting', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · structuring findings' },
      { label: 'HackerOne · Writing quality reports', url: 'https://docs.hackerone.com/en/articles/8368761-quality-reports', note: 'Vendor docs · what triagers look for' },
    ] },
    { t: 'quiz', q: 'What single quality most determines fast triage?', options: ['A high severity label', 'Reproducibility by someone who has never seen the target', 'The number of screenshots', 'A long technical background section'], answer: 1, why: 'If a triager can reproduce the issue from your steps, they can confirm, score, and route it quickly.' },
  ],

  'path-routine': [
    { t: 'h', v: 'A repeatable loop beats occasional bursts' },
    { t: 'p', v: 'Skill in this field compounds through consistency, not through marathon sessions. A sustainable routine cycles through one program at a time: re-read the scope, refresh your map, pick a single hypothesis, gather minimal evidence, and write a learning note even when the result is "not a bug." Over months, those notes become a personal methodology no course can hand you.' },
    { t: 'p', v: 'Treat every cycle as ending in a decision, not an open loop. Each hypothesis resolves to report, monitor, document, or stop — so nothing lingers half-tested and your attention always has somewhere clear to go next.' },
    { t: 'visual', id: 'hunter-loop', caption: 'Every cycle ends in an explicit decision: report, monitor, document, or stop.' },
    { t: 'steps', v: [
      { title: 'Review scope', v: 'Re-read the policy; note any changes since last session.' },
      { title: 'Refresh the map', v: 'Update your actor/object/action map with new features.' },
      { title: 'One hypothesis', v: 'Pick a single falsifiable question and test only that.' },
      { title: 'Decide & record', v: 'Report, monitor, document, or stop — then log what you learned.' },
    ] },
    { t: 'note', kind: 'tip', v: 'Improve one workflow each month and re-read disclosed reports. Small, steady upgrades to your process outperform any single clever trick.' },
    { t: 'sources', v: [
      { label: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · a methodology to internalize over time' },
      { label: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', note: 'Free labs to keep one skill sharp each month' },
    ] },
    { t: 'quiz', q: 'How should each hunting cycle end?', options: ['With an open-ended list of ideas', 'With an explicit decision: report, monitor, document, or stop', 'With a new tool installed', 'With a higher severity claim'], answer: 1, why: 'Resolving every hypothesis to a clear decision keeps your process disciplined and prevents half-tested loose ends.' },
  ],
}
