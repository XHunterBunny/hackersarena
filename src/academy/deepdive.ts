import type { LBlock } from './types'

const OWASP = (slug: string) => `https://cheatsheetseries.owasp.org/cheatsheets/${slug}.html`
const O = 'OWASP · CC BY-SA'

/* Extra sections per lesson, written in our own words from open references. */
export const DEEP: Record<string, LBlock[]> = {
  'mod-01-web-requests': [
    { t: 'h', v: 'Go deeper: status codes, cookies and redirects' },
    { t: 'table', head: ['Family', 'Meaning', 'What to notice while testing'], rows: [
      ['2xx', 'The request worked', 'A 200 to a request that should be refused is a finding candidate'],
      ['3xx', 'Go somewhere else', 'Follow the Location header; redirects reveal hidden hosts and flows'],
      ['4xx', 'Client-side problem', '401 vs 403 vs 404 can show whether an object exists'],
      ['5xx', 'Server-side problem', 'Stack traces and verbose errors leak internals'],
    ] },
    { t: 'code', lang: 'bash', v: '# Inspect only the headers, including cookie flags (your own lab or in-scope host)\ncurl -sI https://app.example.test/login\n\n# Look for: Set-Cookie: session=...; Secure; HttpOnly; SameSite=Lax' },
    { t: 'list', v: ['Secure keeps a cookie off plain HTTP.', 'HttpOnly hides it from page scripts.', 'SameSite limits cross-site sending and softens CSRF.'] },
    { t: 'sources', v: [
      { label: 'MDN · An overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', note: 'CC BY-SA · the clearest free HTTP reference' },
      { label: 'MDN · HTTP cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies', note: 'CC BY-SA · attributes and security' },
    ] },
  ],
  'mod-02-web-apps': [
    { t: 'h', v: 'Go deeper: reading an application before attacking it' },
    { t: 'steps', v: [
      { title: 'Identify the front end', v: 'Note frameworks from page source and static file names; they hint at default routes.' },
      { title: 'Identify the back end', v: 'Headers, cookie names and error pages often reveal the language and server.' },
      { title: 'List the API calls', v: 'Watch the network tab while you use each feature and write down every endpoint.' },
      { title: 'Map the trust decisions', v: 'Mark every place the server relies on something the client sent.' },
    ] },
    { t: 'note', kind: 'info', v: 'A page that looks static can be a single-page app talking to a JSON API. Always check what the browser actually requests, not just what it draws.' },
    { t: 'sources', v: [
      { label: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'CC BY-SA · full testing methodology' },
      { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', note: 'CC BY-SA · the standard risk list' },
    ] },
  ],
  'mod-03-web-proxies': [
    { t: 'h', v: 'Go deeper: a free proxy you can start with today' },
    { t: 'p', v: 'OWASP ZAP is open source and does everything a beginner needs: intercept, replay, spider and passive scanning. The habits transfer directly to Burp or any other proxy.' },
    { t: 'code', lang: 'bash', v: '# Run ZAP headless against YOUR OWN lab to get a passive baseline\ndocker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://lab.local:8080' },
    { t: 'list', v: ['Set the browser proxy to 127.0.0.1 and install the proxy CA in a test profile only.', 'Use scope rules so traffic to other sites is never recorded or modified.', 'Save the session file with your notes for later reports.'] },
    { t: 'sources', v: [
      { label: 'ZAP documentation', url: 'https://www.zaproxy.org/docs/', note: 'Apache-2.0 project · guides and desktop help' },
    ] },
  ],
  'mod-04-information-gathering': [
    { t: 'h', v: 'Go deeper: passive first, in order' },
    { t: 'table', head: ['Source', 'Command or place', 'You learn'], rows: [
      ['DNS records', 'dig example.test ANY +short', 'Mail, name servers, hosting'],
      ['WHOIS', 'whois example.test', 'Registrar and ownership hints'],
      ['Certificates', 'Certificate transparency search', 'Sub-domains that once had a cert'],
      ['robots.txt', 'curl -s https://example.test/robots.txt', 'Paths the owner asked crawlers to avoid'],
      ['Archives', 'Wayback Machine', 'Old routes that may still exist'],
    ] },
    { t: 'note', kind: 'warn', v: 'Passive sources are safe. Anything that sends traffic to the target, including DNS brute forcing, must be covered by the program policy.' },
    { t: 'sources', v: [
      { label: 'OWASP WSTG · Information gathering', url: 'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/', note: 'CC BY-SA · step-by-step recon tests' },
      { label: 'SecLists', url: 'https://github.com/danielmiessler/SecLists', note: 'MIT · the standard free wordlist collection' },
    ] },
  ],
  'mod-05-ffuf-fuzzing': [
    { t: 'h', v: 'Go deeper: filtering noise is the real skill' },
    { t: 'p', v: 'A fuzzer that prints everything teaches you nothing. Learn the baseline response first, then filter by size, word count or status so only different answers remain.' },
    { t: 'code', lang: 'bash', v: '# Lab only: find the size of the "not found" page, then hide it\ncurl -s http://lab.local/zzzz | wc -c\nffuf -u http://lab.local/FUZZ -w common.txt -fs 1425 -rate 20 -t 5' },
    { t: 'table', head: ['Flag', 'Purpose'], rows: [['-fc / -fs / -fw', 'Filter by code, size or words'], ['-mc', 'Match only listed status codes'], ['-rate', 'Cap requests per second'], ['-e .php,.bak', 'Try extra extensions'], ['-recursion', 'Descend into found directories']] },
    { t: 'sources', v: [
      { label: 'ffuf on GitHub', url: 'https://github.com/ffuf/ffuf', note: 'MIT · README with every option' },
      { label: 'SecLists · Discovery/Web-Content', url: 'https://github.com/danielmiessler/SecLists/tree/master/Discovery/Web-Content', note: 'MIT · ready-made content lists' },
    ] },
  ],
  'mod-06-js-deobfuscation': [
    { t: 'h', v: 'Go deeper: a safe reading routine' },
    { t: 'steps', v: [
      { title: 'Beautify', v: 'Run the file through a formatter so indentation and line breaks return.' },
      { title: 'Rename', v: 'Give meaningful names to the few variables that matter as you learn what they do.' },
      { title: 'Follow the network calls', v: 'Search for fetch, XMLHttpRequest and URL strings; they show the real API.' },
      { title: 'Decode pieces in a sandbox', v: 'Evaluate small string tables in a scratch console, never the whole script on a real page.' },
    ] },
    { t: 'code', lang: 'bash', v: '# Format a downloaded script locally\nnpx prettier --write app.min.js\n# Find interesting strings\ngrep -nE "fetch\\(|XMLHttpRequest|/api/" app.min.js' },
    { t: 'sources', v: [
      { label: 'MDN · JavaScript guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', note: 'CC BY-SA · learn what you are reading' },
    ] },
  ],
  'mod-07a-xss-find': [
    { t: 'h', v: 'Go deeper: match the payload to the context' },
    { t: 'table', head: ['Where input lands', 'Question to ask', 'Safe marker idea'], rows: [
      ['HTML body', 'Is it encoded for HTML?', 'A distinctive harmless word, then view source'],
      ['Attribute', 'Can the quote be closed?', 'Observe whether quotes are escaped'],
      ['JavaScript string', 'Is it inside script data?', 'Check escaping of quotes and slashes'],
      ['URL / href', 'Are schemes filtered?', 'Observe which schemes survive'],
      ['DOM sink', 'Does client code write it?', 'Search the JS for innerHTML and document.write'],
    ] },
    { t: 'note', kind: 'tip', v: 'Use a unique, harmless token such as xss-probe-7731 first. If it comes back unencoded in the right context, you have a reason to go further within scope.' },
    { t: 'sources', v: [
      { label: 'OWASP XSS Prevention Cheat Sheet', url: OWASP('Cross_Site_Scripting_Prevention_Cheat_Sheet'), note: O },
      { label: 'OWASP DOM-based XSS Prevention', url: OWASP('DOM_based_XSS_Prevention_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-07b-xss-defend': [
    { t: 'h', v: 'Go deeper: a starter Content Security Policy' },
    { t: 'code', lang: 'http', v: 'Content-Security-Policy: default-src \'self\'; script-src \'self\'; object-src \'none\'; base-uri \'none\'; frame-ancestors \'none\'' },
    { t: 'list', v: ['Start in report-only mode to see what would break.', 'Avoid unsafe-inline; use nonces or hashes for necessary inline scripts.', 'CSP is a second layer; output encoding remains the primary fix.'] },
    { t: 'sources', v: [
      { label: 'MDN · Content Security Policy', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP', note: 'CC BY-SA · directives explained' },
      { label: 'OWASP Content Security Policy', url: OWASP('Content_Security_Policy_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-08-sqli': [
    { t: 'h', v: 'Go deeper: what the database sees' },
    { t: 'code', lang: 'sql', v: '-- Vulnerable shape: data becomes part of the statement\nSELECT * FROM users WHERE name = \'' + "' + input + '" + '\';\n\n-- Safe shape: statement and data travel separately\nSELECT * FROM users WHERE name = ?;' },
    { t: 'table', head: ['Technique', 'Signal a tester sees', 'Fix'], rows: [
      ['Error-based', 'Database error text in the response', 'Parameterised queries, generic errors'],
      ['Boolean-based', 'Page differs for true vs false', 'Parameterised queries'],
      ['Time-based', 'Response delay changes', 'Parameterised queries, least privilege'],
    ] },
    { t: 'sources', v: [
      { label: 'OWASP SQL Injection Prevention', url: OWASP('SQL_Injection_Prevention_Cheat_Sheet'), note: O },
      { label: 'OWASP Query Parameterization', url: OWASP('Query_Parameterization_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-09-sqlmap': [
    { t: 'h', v: 'Go deeper: use the tool conservatively' },
    { t: 'code', lang: 'bash', v: '# Lab only. Start gentle: low level/risk, single thread, saved request file\nsqlmap -r request.txt --level=1 --risk=1 --threads=1 --batch\n\n# Prefer read-only proof such as the DBMS banner\nsqlmap -r request.txt --banner --batch' },
    { t: 'note', kind: 'warn', v: 'Automated scanners are noisy and often banned by program rules. Confirm by hand first and stop at the smallest proof, which is usually the database type.' },
    { t: 'sources', v: [
      { label: 'sqlmap usage wiki', url: 'https://github.com/sqlmapproject/sqlmap/wiki/Usage', note: 'GPL project · every option documented' },
    ] },
  ],
  'mod-10-cmdi': [
    { t: 'h', v: 'Go deeper: review checklist' },
    { t: 'list', v: ['Search the repo for process-launching helpers that take a single string.', 'Confirm each has a validated, typed input before the call.', 'Check that containers and service users cannot reach secrets they do not need.', 'Add a unit test that feeds awkward input and expects rejection.'] },
    { t: 'sources', v: [
      { label: 'OWASP OS Command Injection Defense', url: OWASP('OS_Command_Injection_Defense_Cheat_Sheet'), note: O },
      { label: 'OWASP Input Validation', url: OWASP('Input_Validation_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-11-file-upload': [
    { t: 'h', v: 'Go deeper: a short upload hardening list' },
    { t: 'list', v: ['Limit size and count; reject anything unexpected early.', 'Re-encode images server-side to strip embedded surprises.', 'Scan with antivirus where users share files.', 'Serve from a separate domain so any mistake cannot touch your session cookies.'] },
    { t: 'sources', v: [
      { label: 'OWASP File Upload Cheat Sheet', url: OWASP('File_Upload_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-12-server-side': [
    { t: 'h', v: 'Go deeper: where these features hide' },
    { t: 'cards', v: [
      { icon: 'link', title: 'Webhooks and previews', v: 'Any "enter a URL" box that makes the server fetch something.' },
      { icon: 'file', title: 'Importers', v: 'CSV, XML, SVG and office files parsed on the server.' },
      { icon: 'mail', title: 'Email and PDF templates', v: 'Custom text dropped into rendered documents.' },
    ] },
    { t: 'sources', v: [
      { label: 'OWASP SSRF Prevention', url: OWASP('Server_Side_Request_Forgery_Prevention_Cheat_Sheet'), note: O },
      { label: 'OWASP XXE Prevention', url: OWASP('XML_External_Entity_Prevention_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-13-brute-force': [
    { t: 'h', v: 'Go deeper: what good login defence looks like' },
    { t: 'table', head: ['Layer', 'Example setting'], rows: [
      ['Rate limit', 'Few attempts per account and per IP per minute'],
      ['Backoff', 'Growing delay instead of hard lockout to avoid denial of service'],
      ['MFA', 'Second factor on every sensitive login'],
      ['Password policy', 'Length over complexity; check against breached lists'],
      ['Alerting', 'Notify the owner about repeated failures'],
    ] },
    { t: 'note', kind: 'warn', v: 'Credential guessing is out of scope on most programs. Report weak defences from observation of documented behaviour, not by hammering a real login.' },
    { t: 'sources', v: [
      { label: 'OWASP Authentication Cheat Sheet', url: OWASP('Authentication_Cheat_Sheet'), note: O },
      { label: 'OWASP Credential Stuffing Prevention', url: OWASP('Credential_Stuffing_Prevention_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-14-broken-auth': [
    { t: 'h', v: 'Go deeper: lifecycle checklist' },
    { t: 'steps', v: [
      { title: 'Sign-up', v: 'Is email ownership verified before access is granted?' },
      { title: 'Reset', v: 'Are tokens random, single-use, short-lived and bound to the account?' },
      { title: 'Session', v: 'Is the ID regenerated on login and destroyed on logout?' },
      { title: 'Recovery', v: 'Do support and recovery paths enforce the same checks as login?' },
    ] },
    { t: 'sources', v: [
      { label: 'OWASP Session Management', url: OWASP('Session_Management_Cheat_Sheet'), note: O },
      { label: 'OWASP Forgot Password', url: OWASP('Forgot_Password_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-16-file-inclusion': [
    { t: 'h', v: 'Go deeper: a safe lookup pattern' },
    { t: 'code', lang: 'python', v: '# Map a short key to a fixed file instead of using the raw value\nPAGES = {"about": "about.html", "help": "help.html"}\nname = PAGES.get(request.args.get("page", "about"))\nif name is None:\n    abort(404)\nreturn send_from_directory("/srv/pages", name)' },
    { t: 'list', v: ['Never join user input into a path.', 'Resolve the real path and confirm it stays inside the intended folder.', 'Run the app with file access only to what it needs.'] },
    { t: 'sources', v: [
      { label: 'OWASP Path Traversal', url: 'https://owasp.org/www-community/attacks/Path_Traversal', note: 'CC BY-SA · explanation and examples' },
      { label: 'OWASP WSTG · File inclusion', url: 'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/11.1-Testing_for_Local_File_Inclusion', note: 'CC BY-SA · test guide' },
    ] },
  ],
  'mod-18-web-api': [
    { t: 'h', v: 'Go deeper: the API risk list' },
    { t: 'table', head: ['API risk', 'One-line test idea'], rows: [
      ['Broken object-level authorisation', 'Two accounts, same object, compare responses'],
      ['Broken authentication', 'Are tokens validated on every route?'],
      ['Excessive data exposure', 'Does the response contain fields the UI never shows?'],
      ['Mass assignment', 'Does the server accept fields it should control?'],
      ['Unrestricted resource use', 'Are limits documented and enforced?'],
    ] },
    { t: 'sources', v: [
      { label: 'OWASP API Security Top 10', url: 'https://owasp.org/API-Security/', note: 'CC BY-SA · the standard API risk list' },
      { label: 'OWASP REST Security', url: OWASP('REST_Security_Cheat_Sheet'), note: O },
    ] },
  ],
  'mod-19-wordpress': [
    { t: 'h', v: 'Go deeper: hardening checklist for your own site' },
    { t: 'list', v: ['Keep core, plugins and themes updated; remove what you do not use.', 'Disable file editing in the dashboard and use least-privilege roles.', 'Protect wp-login with MFA and rate limits.', 'Back up off-site and test a restore.'] },
    { t: 'code', lang: 'php', v: '// wp-config.php hardening\ndefine( \'DISALLOW_FILE_EDIT\', true );\ndefine( \'FORCE_SSL_ADMIN\', true );' },
    { t: 'sources', v: [
      { label: 'WordPress hardening guide', url: 'https://developer.wordpress.org/advanced-administration/security/hardening/', note: 'Official developer docs' },
      { label: 'WPScan', url: 'https://github.com/wpscanteam/wpscan', note: 'Free for non-commercial use · for your own sites' },
    ] },
  ],
  'mod-20-bounty-process': [
    { t: 'h', v: 'Go deeper: the etiquette that gets you paid' },
    { t: 'list', v: ['Read the policy twice and quote the scope line you relied on.', 'Search for duplicates in disclosed reports before submitting.', 'Answer triager questions quickly and politely.', 'Never threaten public disclosure; follow the program disclosure rules.', 'Keep a log of every program, date, outcome and lesson.'] },
    { t: 'sources', v: [
      { label: 'disclose.io', url: 'https://disclose.io', note: 'Open safe-harbor policy standards' },
      { label: 'OWASP WSTG reporting', url: 'https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README', note: 'CC BY-SA · structure a report' },
    ] },
  ],
}
