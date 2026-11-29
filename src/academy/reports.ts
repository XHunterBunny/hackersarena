/* Curated, real, publicly-disclosed bug bounty reports.
   Sources: HackerOne Hacktivity + reddelexc/hackerone-reports rankings. */

export type Report = {
  id: string
  title: string
  program: string
  type: string
  severity: 'Critical' | 'High' | 'Medium'
  bounty: string
  upvotes: number
  url: string
  summary: string
  lesson: string
}

export const REPORTS: Report[] = [
  {
    id: '2262382', title: 'SSRF via unsanitised error message on HackerOne', program: 'HackerOne',
    type: 'SSRF', severity: 'Critical', bounty: 'Undisclosed', upvotes: 640,
    url: 'https://hackerone.com/reports/2262382',
    summary: 'Missing output sanitisation let an attacker make requests from HackerOne\'s own servers to internal systems, including internal AWS services.',
    lesson: 'Even the platform that hosts bug bounties has SSRF. Always test error messages and any server-side fetch for internal reachability.',
  },
  {
    id: '341876', title: 'Account takeover via leaked session cookie', program: 'HackerOne',
    type: 'Account Takeover', severity: 'Critical', bounty: '$20,000', upvotes: 1624,
    url: 'https://hackerone.com/reports/341876',
    summary: 'A support-system misconfiguration leaked a valid session cookie, allowing full takeover of a HackerOne account. One of the most upvoted reports ever.',
    lesson: 'Session material can leak through unexpected side channels (support tools, logs, emails). Follow the cookie everywhere it travels.',
  },
  {
    id: '96470', title: 'GitHub access token exposure', program: 'Shopify',
    type: 'Secret Exposure', severity: 'Critical', bounty: '$50,000', upvotes: 1526,
    url: 'https://hackerone.com/reports/96470',
    summary: 'An exposed GitHub access token granted access to Shopify private repositories — a single leaked secret with enormous blast radius.',
    lesson: 'Recon includes source-code & secret hunting. A leaked token is often worth more than a clever payload.',
  },
  {
    id: '950881', title: 'IDOR when editing email leads to account takeover', program: 'Automattic (Atavist)',
    type: 'IDOR', severity: 'Critical', bounty: 'Undisclosed', upvotes: 200,
    url: 'https://hackerone.com/reports/950881',
    summary: 'A sequential id parameter in the email-change request was not authorised, so an attacker could change any account\'s email — and take it over.',
    lesson: 'Sequential IDs + a state-changing action + no ownership check = account takeover. The textbook IDOR.',
  },
  {
    id: '969223', title: 'IDOR to account takeover at the DoD', program: 'U.S. Dept of Defense',
    type: 'IDOR', severity: 'High', bounty: 'Undisclosed', upvotes: 320,
    url: 'https://hackerone.com/reports/969223',
    summary: 'A classic broken-access-control chain in a government application, escalated all the way to full account takeover.',
    lesson: 'Government scopes are huge and often legacy. Methodical IDOR testing pays off even on hardened-looking targets.',
  },
  {
    id: '326040', title: 'SSRF via outdated Confluence bypasses firewalls', program: 'U.S. Dept of Defense',
    type: 'SSRF', severity: 'High', bounty: 'Undisclosed', upvotes: 410,
    url: 'https://hackerone.com/reports/326040',
    summary: 'An outdated Atlassian Confluence install allowed SSRF used to port-scan (XSPA) and reach internal DoD servers behind the firewall.',
    lesson: 'Fingerprint software versions during recon — a single outdated component can hand you SSRF for free.',
  },
  {
    id: '485748', title: 'Stored XSS on X/Twitter MoPub reports', program: 'X / xAI',
    type: 'XSS', severity: 'High', bounty: 'Undisclosed', upvotes: 190,
    url: 'https://hackerone.com/reports/485748',
    summary: 'A stored XSS fired for anyone who opened the affected report page — turning a reporting feature into an attack vector against staff.',
    lesson: 'Stored XSS in internal/admin views is high impact: it targets the very people who review your reports.',
  },
  {
    id: '508459', title: 'Server-Side Request Forgery (honoki)', program: 'Public',
    type: 'SSRF', severity: 'High', bounty: 'Undisclosed', upvotes: 260,
    url: 'https://hackerone.com/reports/508459',
    summary: 'A widely-cited, exceptionally well-written SSRF report — often recommended as a model for how to document out-of-band bugs.',
    lesson: 'Study it as much for the writing as the bug. Clear structure and proof of impact are what get reports paid.',
  },
]

export const REPORT_SOURCES = [
  { label: 'reddelexc/hackerone-reports (top disclosed, by bug type)', url: 'https://github.com/reddelexc/hackerone-reports' },
  { label: 'HackerOne Hacktivity (live disclosed feed)', url: 'https://hackerone.com/hacktivity' },
  { label: 'pentester.land — list of bug bounty writeups', url: 'https://pentester.land/list-of-bug-bounty-writeups.html' },
  { label: 'PortSwigger Research', url: 'https://portswigger.net/research' },
]
