import type { Chapter } from './types'

export const netB: Chapter[] = [
  {
    title: '03 · Routing & the secure web',
    lessons: [
      {
        id: 'nw-09-routing',
        title: 'N09. Routing: how packets find their way',
        mins: 16,
        icon: 'map',
        blocks: [
          { t: 'p', v: 'Switches move frames inside one network. The moment a packet has to leave that network, a router takes over. A router has one job: look at the destination IP, pick the best next hop, and forward. No router knows the whole path. Each one only knows the next step, and the internet works because millions of these small decisions line up.' },
          { t: 'badges', v: [{ icon: 'map', label: 'Routing table' }, { icon: 'network', label: 'Default gateway' }, { icon: 'repeat', label: 'TTL' }, { icon: 'globe', label: 'BGP & ASes' }] },
          { t: 'h', v: 'The default gateway' },
          { t: 'p', v: 'Your laptop has a very short list of rules: "addresses in my own subnet, I deliver directly using ARP; everything else, hand to the default gateway." The gateway is usually your home router or the first router in an office VLAN. If the gateway setting is wrong or missing, you can talk to neighbours but not to the internet, a classic symptom worth remembering.' },
          { t: 'h', v: 'Reading a routing table' },
          { t: 'p', v: 'Routers and hosts choose a route using longest-prefix match: of all entries that contain the destination, the most specific (largest prefix length) wins. A /24 beats a /16, which beats the default route 0.0.0.0/0.' },
          { t: 'code', lang: 'bash', v: `# Show the IPv4 routing table on Linux
ip route show
# default via 192.168.1.1 dev eth0 proto dhcp metric 100   <- catch-all route
# 192.168.1.0/24 dev eth0 proto kernel scope link          <- directly connected

# Ask the kernel which route a specific destination would use
ip route get 203.0.113.10

# Add a static route in YOUR lab VM: reach 198.51.100.0/24 via a lab router
sudo ip route add 198.51.100.0/24 via 192.168.1.254
# (temporary: lost on reboot unless saved in your network config)` },
          { t: 'h', v: 'Static vs dynamic routing' },
          { t: 'table', head: ['Type', 'How routes arrive', 'Good for', 'Weakness'], rows: [
            ['Static', 'An admin types them in', 'Small networks, stub sites, default routes', 'No automatic failover, error-prone at scale'],
            ['RIP', 'Neighbours share full tables periodically (distance-vector, hop count, max 15)', 'Teaching, tiny legacy networks', 'Slow convergence, tiny scale'],
            ['OSPF', 'Routers flood link-state info, each runs shortest-path (Dijkstra)', 'Inside one organisation (an IGP)', 'Needs design (areas) as it grows'],
            ['BGP', 'Neighbours exchange prefixes plus policy between organisations', 'The internet itself', 'Trust-based: mistakes or hijacks spread widely'],
          ] },
          { t: 'h', v: 'Autonomous Systems and BGP' },
          { t: 'p', v: 'The internet is a network of networks. Each independently run network (an ISP, a cloud, a university) is an Autonomous System (AS) with a number such as AS64496 (documentation range). Interior protocols like OSPF run inside an AS; BGP runs between ASes. BGP does not pick the fastest path; it picks the path that best matches business policy: prefer the customer, then the peer, then the paid transit provider, then shortest AS path. Because BGP originally trusted whatever neighbours announced, a wrongly announced prefix can pull traffic to the wrong place. That is why RPKI route-origin validation is being rolled out.' },
          { t: 'img', id: 'net:traceroute', caption: 'Each router decrements TTL; when it hits zero the router answers with ICMP Time Exceeded, revealing itself as one hop.' },
          { t: 'h', v: 'TTL and traceroute' },
          { t: 'p', v: 'Every IP packet carries a Time To Live counter. Each router subtracts one. At zero the packet is dropped and the router sends back an ICMP "Time Exceeded" message. This stops packets looping forever, and traceroute abuses it on purpose: send probes with TTL 1, 2, 3 and so on, and each reply reveals the next router along the path.' },
          { t: 'term', title: 'traceroute to a lab host', lines: [
            { k: 'cmd', v: 'traceroute -n 203.0.113.10' },
            { k: 'out', v: 'traceroute to 203.0.113.10, 30 hops max, 60 byte packets' },
            { k: 'ok', v: ' 1  192.168.1.1     0.8 ms   0.7 ms   0.7 ms' },
            { k: 'ok', v: ' 2  198.51.100.1    9.4 ms   9.1 ms   9.3 ms' },
            { k: 'warn', v: ' 3  * * *' },
            { k: 'ok', v: ' 4  192.0.2.77      18.2 ms  18.0 ms  18.6 ms' },
            { k: 'ok', v: ' 5  203.0.113.10    21.5 ms  21.1 ms  21.4 ms' },
            { k: 'out', v: '# hop 3 silent: a router that drops/ignores probes, not necessarily a fault' },
          ] },
          { t: 'note', kind: 'info', v: 'Stars (* * *) mean no reply to the probe, often because of a firewall or rate limit on ICMP. If later hops answer, the path is fine. Only worry when everything after a hop is silent.' },
          { t: 'cards', v: [
            { icon: 'map', title: 'Longest prefix wins', v: 'The most specific matching route is always chosen, regardless of order in the table.' },
            { icon: 'repeat', title: 'Asymmetric paths', v: 'The way there and the way back can differ. Traceroute only shows the forward path.' },
            { icon: 'shield', title: 'BGP hijacks', v: 'Announcing someone else\'s prefix can redirect traffic. RPKI and filtering are the defence.' },
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Inspect your table', v: 'Run ip route show (Linux) or route print (Windows). Identify the default route and your connected subnet.' },
            { title: 'Ask the kernel', v: 'Run ip route get 192.0.2.1 and note which interface and gateway it chooses.' },
            { title: 'Trace a path', v: 'Run traceroute -n example.com (or tracert on Windows). Count hops and spot where latency jumps.' },
            { title: 'Look up an AS', v: 'Take a public hop IP and search it on a public BGP looking-glass or WHOIS to see which AS owns it.' },
          ] },
          { t: 'quiz', q: 'A host has routes 10.0.0.0/8, 10.1.0.0/16 and 0.0.0.0/0. Where does a packet to 10.1.5.9 go?', options: ['The /8 route, as it was added first', 'The /16 route, the longest matching prefix', 'The default route', 'It is dropped as ambiguous'], answer: 1, why: 'Longest-prefix match selects the most specific route that contains the destination: 10.1.0.0/16.' },
          { t: 'sources', v: [{ label: 'RFC Editor', url: 'https://www.rfc-editor.org/', note: 'RFC 791 (IP), RFC 4271 (BGP), RFC 2328 (OSPF)' }, { label: 'Cloudflare Learning', url: 'https://www.cloudflare.com/learning/', note: 'What is BGP, what is an AS' }] },
        ],
      },
      {
        id: 'nw-10-icmp-diagnostics',
        title: 'N10. ICMP & troubleshooting like a pro',
        mins: 15,
        icon: 'search',
        blocks: [
          { t: 'p', v: 'ICMP is the network layer\'s way of talking about itself: "destination unreachable", "time exceeded", "echo request". It carries no user data, only diagnostics and error reports. Learning to read it, and to troubleshoot in an orderly way, is the difference between guessing and knowing.' },
          { t: 'badges', v: [{ icon: 'search', label: 'ping' }, { icon: 'map', label: 'traceroute / mtr' }, { icon: 'layers', label: 'MTU' }, { icon: 'target', label: 'Method' }] },
          { t: 'visual', id: 'net-stack', caption: 'Troubleshoot up or down the stack, never randomly.' },
          { t: 'h', v: 'ping: is it alive, and how far?' },
          { t: 'p', v: 'ping sends ICMP Echo Request and waits for Echo Reply. You learn reachability, round-trip time, and packet loss. Remember that silence does not always mean down: many hosts and clouds block ICMP on purpose.' },
          { t: 'term', title: 'ping with loss', lines: [
            { k: 'cmd', v: 'ping -c 5 192.0.2.10' },
            { k: 'ok', v: '64 bytes from 192.0.2.10: icmp_seq=1 ttl=57 time=14.2 ms' },
            { k: 'ok', v: '64 bytes from 192.0.2.10: icmp_seq=2 ttl=57 time=14.0 ms' },
            { k: 'err', v: 'Request timeout for icmp_seq 3' },
            { k: 'ok', v: '64 bytes from 192.0.2.10: icmp_seq=4 ttl=57 time=15.1 ms' },
            { k: 'warn', v: '5 packets transmitted, 4 received, 20% packet loss' },
            { k: 'out', v: 'rtt min/avg/max = 14.0/14.4/15.1 ms' },
          ] },
          { t: 'p', v: 'Notice ttl=57. Hosts start at 64, 128 or 255, so 57 suggests about 7 hops away from a Linux-style sender. Use it as a hint, not proof.' },
          { t: 'h', v: 'mtr: traceroute plus ping, live' },
          { t: 'code', lang: 'bash', v: `# Report mode: 100 probes per hop, numeric output, wide report
mtr -rwn -c 100 203.0.113.10

# How to read it:
#  Loss% at the LAST hop matters most. Loss only at a middle hop that
#  does not continue to later hops = router rate-limiting ICMP, not a real problem.
#  Loss that starts at hop N and persists to the end = a real fault near hop N.` },
          { t: 'h', v: 'MTU: when small works and big hangs' },
          { t: 'p', v: 'The MTU is the largest packet a link carries, typically 1500 bytes on Ethernet. If a packet is too big and marked Do-Not-Fragment, a router should reply with ICMP "Fragmentation needed". If a firewall blocks all ICMP, that message never arrives and big transfers stall while tiny ones (ping, SSH login) work. This "black hole" is a famous cause of weird VPN and tunnel problems.' },
          { t: 'code', lang: 'bash', v: `# Probe the path MTU with the Do-Not-Fragment flag.
# 1472 payload + 28 bytes of headers (20 IP + 8 ICMP) = 1500
ping -M do -s 1472 -c 3 192.0.2.10   # Linux
# "Message too long" or a timeout means the path MTU is smaller: lower -s until it passes` },
          { t: 'h', v: 'A layer-by-layer method' },
          { t: 'steps', v: [
            { title: 'L1 Physical', v: 'Cable, Wi-Fi signal, link light. Check ip link for state UP.' },
            { title: 'L2 Link', v: 'Right VLAN or SSID? Does ip neigh show your gateway with a MAC address?' },
            { title: 'L3 Network', v: 'Valid IP, correct mask, default gateway set? Ping the gateway, then a public IP such as 192.0.2.1 in your lab.' },
            { title: 'L4 Transport', v: 'Is the port open? Test with nc -vz host 443. Refused = nothing listening; timeout = filtered.' },
            { title: 'DNS', v: 'IP works but names fail? Try dig example.com and compare resolvers.' },
            { title: 'L7 Application', v: 'Port is open but the app misbehaves: use curl -v and read the logs.' },
          ] },
          { t: 'note', kind: 'tip', v: 'Split the problem in half. If ping to an IP works but a name does not, you just eliminated layers 1 to 3 and pointed straight at DNS.' },
          { t: 'table', head: ['Symptom', 'Likely layer', 'First test'], rows: [
            ['No link, no IP', 'L1 / L2', 'ip link, cable, Wi-Fi'],
            ['Local works, internet not', 'L3 gateway / routing', 'ip route, ping gateway'],
            ['IP pings, names fail', 'DNS', 'dig, resolv.conf'],
            ['Connection refused', 'L4 service down', 'ss -tlnp on the server'],
            ['Timeout on one port only', 'Firewall', 'nc -vz, firewall rules'],
            ['Small works, large hangs', 'MTU', 'ping -M do -s'],
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Baseline', v: 'Ping your gateway, then 1.1.1.1 or a lab IP, then a hostname. Record which step first fails or slows.' },
            { title: 'Find your MTU', v: 'Use ping -M do with -s 1472, then reduce until it passes. Only test hosts you own or are allowed to test.' },
            { title: 'Watch a path', v: 'Run mtr -rwn -c 50 example.com and identify the hop where latency first rises and stays high.' },
          ] },
          { t: 'quiz', q: 'mtr shows 60% loss at hop 4 only, while hops 5 to 8 show 0% loss. What is the most likely explanation?', options: ['Real packet loss at hop 4 hurts you', 'Hop 4 rate-limits ICMP replies, traffic through it is fine', 'Your DNS is broken', 'MTU mismatch'], answer: 1, why: 'Loss that does not persist to later hops means the router deprioritises its own ICMP replies; forwarded traffic is unaffected.' },
          { t: 'sources', v: [{ label: 'man7.org man pages', url: 'https://man7.org/linux/man-pages/', note: 'ping(8), ip(8), ss(8)' }, { label: 'RFC Editor', url: 'https://www.rfc-editor.org/', note: 'RFC 792 (ICMP)' }] },
        ],
      },
      {
        id: 'nw-11-http',
        title: 'N11. HTTP in depth',
        mins: 20,
        icon: 'globe',
        blocks: [
          { t: 'p', v: 'HTTP is the request/response conversation every website and API speaks. A client sends a request line, headers and optionally a body; the server answers with a status line, headers and a body. It is stateless: each request stands alone, which is why cookies and tokens exist. Once you can read raw HTTP, web debugging and web security both become much easier.' },
          { t: 'badges', v: [{ icon: 'globe', label: 'Methods' }, { icon: 'flag', label: 'Status codes' }, { icon: 'file', label: 'Headers' }, { icon: 'zap', label: 'HTTP/2 & 3' }] },
          { t: 'img', id: 'net:http-anatomy', caption: 'A request and its response: start line, headers, blank line, body.' },
          { t: 'visual', id: 'http-verbs', caption: 'Methods describe intent: read, create, replace, delete.' },
          { t: 'h', v: 'Methods' },
          { t: 'table', head: ['Method', 'Meaning', 'Safe?', 'Idempotent?'], rows: [
            ['GET', 'Fetch a resource', 'Yes', 'Yes'],
            ['HEAD', 'Like GET, headers only', 'Yes', 'Yes'],
            ['POST', 'Submit data / create', 'No', 'No'],
            ['PUT', 'Replace a resource', 'No', 'Yes'],
            ['PATCH', 'Partially modify', 'No', 'Not guaranteed'],
            ['DELETE', 'Remove', 'No', 'Yes'],
            ['OPTIONS', 'Ask what is allowed (used by CORS preflight)', 'Yes', 'Yes'],
          ] },
          { t: 'h', v: 'Status codes by family' },
          { t: 'list', v: [
            '1xx informational, e.g. 101 Switching Protocols (WebSocket upgrade).',
            '2xx success: 200 OK, 201 Created, 204 No Content.',
            '3xx redirect: 301 permanent, 302/307 temporary, 304 Not Modified (cache still valid).',
            '4xx client error: 400 bad request, 401 not authenticated, 403 forbidden, 404 not found, 429 too many requests.',
            '5xx server error: 500 crashed, 502 bad gateway, 503 unavailable, 504 gateway timeout.',
          ] },
          { t: 'h', v: 'Headers that matter' },
          { t: 'cards', v: [
            { icon: 'file', title: 'Host', v: 'Names the site requested, letting one IP serve many domains (virtual hosting).' },
            { icon: 'layers', title: 'Content-Type / Accept', v: 'Content negotiation: client lists formats it accepts, server says what it sent.' },
            { icon: 'repeat', title: 'Cache-Control / ETag', v: 'Controls how long responses may be reused and lets clients revalidate cheaply.' },
            { icon: 'key', title: 'Authorization / Cookie', v: 'Carry identity. Treat as secrets and never log them carelessly.' },
          ] },
          { t: 'h', v: 'Caching in short' },
          { t: 'p', v: 'Cache-Control: max-age=3600 lets any cache reuse the response for an hour with no request at all. After that the client sends If-None-Match with the stored ETag; if nothing changed the server answers 304 with no body, saving bandwidth. no-store means never keep it (use for sensitive pages), while private forbids shared caches such as a CDN.' },
          { t: 'h', v: 'HTTP/1.1 vs HTTP/2 vs HTTP/3' },
          { t: 'table', head: ['Version', 'Transport', 'Key idea', 'Pain point solved'], rows: [
            ['HTTP/1.1', 'TCP, text', 'Keep-alive reuses one connection', 'Connection setup cost per request'],
            ['HTTP/2', 'TCP + TLS, binary', 'Many multiplexed streams, header compression', 'Head-of-line blocking at HTTP level'],
            ['HTTP/3', 'QUIC over UDP, always encrypted', 'Independent streams, faster handshakes, connection migration', 'TCP head-of-line blocking on packet loss'],
          ] },
          { t: 'h', v: 'Walking through curl -v' },
          { t: 'code', lang: 'bash', v: `# -v verbose, -I HEAD only. Use against a host you are allowed to test.
curl -vI https://example.com/ 2>&1 | head -40

# Send a custom header and ask for JSON (content negotiation)
curl -s -H "Accept: application/json" https://example.com/api/items

# POST JSON to your own lab API
curl -X POST https://lab.local/api/items \\
  -H "Content-Type: application/json" \\
  -d '{"name":"widget"}'

# Force a protocol version
curl --http1.1 -I https://example.com/
curl --http2   -I https://example.com/` },
          { t: 'term', title: 'curl -vI output, annotated', lines: [
            { k: 'cmd', v: 'curl -vI https://example.com/' },
            { k: 'out', v: '* Connected to example.com (203.0.113.10) port 443' },
            { k: 'ok', v: '* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384' },
            { k: 'out', v: '> HEAD / HTTP/2' },
            { k: 'out', v: '> host: example.com' },
            { k: 'ok', v: '< HTTP/2 200' },
            { k: 'out', v: '< content-type: text/html; charset=UTF-8' },
            { k: 'out', v: '< cache-control: max-age=3600' },
            { k: 'warn', v: '< server: nginx/1.18.0   (version banner leaks info)' },
          ] },
          { t: 'note', kind: 'warn', v: 'Lines starting with > are what you sent, < is what came back, * is curl\'s own commentary. Version banners like nginx/1.18.0 help attackers choose exploits; hide them where possible.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Read a response', v: 'Run curl -vI https://example.com and label request line, each header, and status.' },
            { title: 'Watch a redirect', v: 'Run curl -IL http://example.com and follow the chain of 301/302 to the final page.' },
            { title: 'Test caching', v: 'Fetch an asset twice with curl -I and compare ETag; then send -H "If-None-Match: <etag>" and look for 304.' },
          ] },
          { t: 'quiz', q: 'A server replies 401 to a request. What does that mean?', options: ['The resource does not exist', 'You are authenticated but not allowed', 'The request lacks valid authentication', 'The server crashed'], answer: 2, why: '401 means credentials are missing or invalid. 403 is authenticated but forbidden; 404 not found; 5xx server faults.' },
          { t: 'sources', v: [{ label: 'MDN HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', note: 'Methods, status codes, caching, headers' }, { label: 'RFC Editor', url: 'https://www.rfc-editor.org/', note: 'RFC 9110 HTTP semantics, RFC 9114 HTTP/3' }] },
        ],
      },
      {
        id: 'nw-12-tls',
        title: 'N12. TLS & HTTPS: trust on the wire',
        mins: 19,
        icon: 'lock',
        blocks: [
          { t: 'p', v: 'Plain HTTP is a postcard: anyone on the path can read or change it. TLS wraps the connection so three things hold: confidentiality (nobody can read it), integrity (nobody can alter it undetected) and authentication (you are really talking to the owner of that domain). HTTPS is simply HTTP carried over TLS.' },
          { t: 'badges', v: [{ icon: 'lock', label: 'Encryption' }, { icon: 'key', label: 'Certificates' }, { icon: 'link', label: 'Chain of trust' }, { icon: 'shield', label: 'HSTS' }, { icon: 'zap', label: 'TLS 1.3' }] },
          { t: 'img', id: 'net:tls-chain', caption: 'Your browser trusts a root CA, which signed an intermediate, which signed the site certificate.' },
          { t: 'h', v: 'Certificates and the chain of trust' },
          { t: 'p', v: 'A certificate binds a public key to a name (the Subject Alternative Name list), signed by a Certificate Authority. Your OS and browser ship with a trust store of root CAs. Servers present the leaf certificate plus intermediates; the client follows signatures up to a root it already trusts, checks dates, checks the name matches, and checks revocation status. Break any link and you get the warning page.' },
          { t: 'img', id: 'net:tls-handshake', caption: 'The TLS handshake: agree on parameters, prove identity, derive shared keys.' },
          { t: 'h', v: 'The handshake: 1.2 vs 1.3' },
          { t: 'list', v: [
            'ClientHello: supported versions, cipher suites, a random value, SNI (the hostname wanted) and key-share.',
            'ServerHello plus certificate: server picks parameters and proves identity with its certificate and a signature.',
            'Key exchange: both sides use ephemeral Diffie-Hellman to derive the same session keys. This gives forward secrecy: stealing the server key later cannot decrypt recorded traffic.',
            'Finished: both confirm nothing was tampered with; application data flows encrypted.',
          ] },
          { t: 'table', head: ['Aspect', 'TLS 1.2', 'TLS 1.3'], rows: [
            ['Round trips to first data', '2 RTT', '1 RTT (0-RTT resumption possible)'],
            ['Forward secrecy', 'Optional', 'Mandatory'],
            ['Weak ciphers (RC4, CBC, RSA key transport)', 'Possible if configured', 'Removed'],
            ['Certificate visible on the wire', 'Yes', 'Encrypted'],
          ] },
          { t: 'h', v: 'SNI, HSTS and ACME' },
          { t: 'cards', v: [
            { icon: 'eye', title: 'SNI', v: 'The client names the host inside ClientHello so one IP can serve many certificates. Classic SNI is visible to observers; Encrypted Client Hello is closing that gap.' },
            { icon: 'shield', title: 'HSTS', v: 'Strict-Transport-Security tells the browser: only ever use HTTPS for this site for the next N seconds. It defeats SSL-stripping downgrade attacks.' },
            { icon: 'repeat', title: 'Let\'s Encrypt / ACME', v: "ACME automates issuing certificates: you prove control of a domain (HTTP-01 file or DNS-01 record) and a client such as certbot fetches and renews a free 90-day certificate." },
          ] },
          { t: 'h', v: 'Inspecting a certificate with openssl' },
          { t: 'code', lang: 'bash', v: `# Connect, send SNI, print the chain. Use only hosts you own or may test.
openssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null

# Just the key facts of the leaf certificate
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \\
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName

# Force a version to test what the server accepts (your own lab server)
openssl s_client -connect lab.local:443 -tls1_2 </dev/null` },
          { t: 'term', title: 'openssl s_client summary', lines: [
            { k: 'cmd', v: 'openssl s_client -connect example.com:443 -servername example.com </dev/null' },
            { k: 'out', v: 'subject=CN = example.com' },
            { k: 'out', v: 'issuer=C = US, O = Let\'s Encrypt, CN = R11' },
            { k: 'ok', v: 'Verification: OK' },
            { k: 'ok', v: 'Protocol  : TLSv1.3' },
            { k: 'ok', v: 'Cipher    : TLS_AES_256_GCM_SHA384' },
            { k: 'warn', v: 'notAfter=Dec 14 09:12:44 2026 GMT   (renews in ~75 days)' },
            { k: 'err', v: 'Verify return code: 10 (certificate has expired)   <- what an expired cert looks like' },
          ] },
          { t: 'note', kind: 'warn', v: 'Never click through a certificate warning on a site where you enter passwords. An attacker in the middle presents a fake cert; the warning is the only thing telling you.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Read a leaf cert', v: 'Run the x509 one-liner against a site you use and find issuer, expiry and the SAN list.' },
            { title: 'Count the chain', v: 'Use -showcerts and count certificates. Note which is leaf, intermediate, and that the root is not sent.' },
            { title: 'Check HSTS', v: 'curl -sI https://example.com | grep -i strict-transport and note max-age and includeSubDomains.' },
          ] },
          { t: 'quiz', q: 'What property does ephemeral Diffie-Hellman give that protects recorded traffic if the server key leaks later?', options: ['Certificate pinning', 'Forward secrecy', 'Compression', 'SNI'], answer: 1, why: 'Session keys are derived from throwaway values, so the long-term private key cannot decrypt past sessions.' },
          { t: 'sources', v: [{ label: "Let's Encrypt docs", url: 'https://letsencrypt.org/docs/', note: 'How it works, challenge types, chain of trust' }, { label: 'RFC Editor', url: 'https://www.rfc-editor.org/', note: 'RFC 8446 (TLS 1.3), RFC 6797 (HSTS)' }] },
        ],
      },
    ],
  },
  {
    title: '04 · The web in depth',
    lessons: [
      {
        id: 'nw-13-browser-security',
        title: 'N13. Cookies, origins, CORS & security headers',
        mins: 19,
        icon: 'shield',
        blocks: [
          { t: 'p', v: 'The browser is a sandbox that runs code from strangers while you are logged in to your bank in another tab. Cookies, the same-origin policy and a handful of response headers are the rules keeping those worlds apart. Knowing precisely what each one stops tells you what it does not.' },
          { t: 'badges', v: [{ icon: 'key', label: 'Cookies' }, { icon: 'link', label: 'Same-origin' }, { icon: 'globe', label: 'CORS' }, { icon: 'shield', label: 'CSP & headers' }] },
          { t: 'visual', id: 'xss-flow', caption: 'Injected script runs with the page\'s own privileges, which is what CSP tries to prevent.' },
          { t: 'h', v: 'Cookies and sessions' },
          { t: 'p', v: 'HTTP is stateless, so after login the server gives the browser a session identifier in Set-Cookie, and the browser returns it on every request. Whoever holds that value is you. Attributes decide how safely it travels.' },
          { t: 'table', head: ['Attribute', 'What it does', 'Stops'], rows: [
            ['Secure', 'Only sent over HTTPS', 'Sniffing over plain HTTP'],
            ['HttpOnly', 'Hidden from JavaScript', 'Cookie theft via XSS'],
            ['SameSite=Lax/Strict', 'Not sent on most cross-site requests', 'Most CSRF'],
            ['Path / Domain', 'Scope of where it is sent', 'Over-sharing with subdomains'],
            ['Max-Age / Expires', 'Lifetime', 'Long-lived stolen sessions'],
          ] },
          { t: 'code', lang: 'http', v: `HTTP/1.1 200 OK
# A well-formed session cookie: random ID, locked down
Set-Cookie: sid=9f2c...e1; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=3600` },
          { t: 'h', v: 'Same-origin policy and CORS' },
          { t: 'p', v: 'An origin is scheme + host + port. https://app.example.test and https://api.example.test are different origins. The same-origin policy lets a page send requests anywhere, but prevents scripts from reading responses from another origin. CORS is the controlled loosening: the other server opts in by sending Access-Control-Allow-Origin. For non-simple requests the browser first sends an OPTIONS preflight asking permission.' },
          { t: 'code', lang: 'http', v: `# Preflight the browser sends for a cross-origin PUT with JSON
OPTIONS /api/items HTTP/1.1
Origin: https://app.example.test
Access-Control-Request-Method: PUT

# The API opts in for exactly one origin
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.test
Access-Control-Allow-Methods: GET, PUT
Access-Control-Allow-Headers: Content-Type
Vary: Origin` },
          { t: 'note', kind: 'warn', v: 'CORS protects users, not your API. curl ignores it entirely. A wildcard origin combined with credentials, or blindly reflecting the Origin header, is a real vulnerability; always allow-list exact origins.' },
          { t: 'h', v: 'Security headers: what each stops' },
          { t: 'cards', v: [
            { icon: 'shield', title: 'Content-Security-Policy', v: 'Whitelists where scripts, styles and frames may load from. Limits the damage of XSS and injection.' },
            { icon: 'lock', title: 'Strict-Transport-Security', v: 'Forces HTTPS, blocking downgrade and SSL-strip attacks.' },
            { icon: 'file', title: 'X-Content-Type-Options: nosniff', v: 'Stops browsers guessing a file is a script when it was served as something else.' },
            { icon: 'layers', title: 'frame-ancestors / X-Frame-Options', v: 'Prevents other sites embedding yours in an iframe, defeating clickjacking.' },
            { icon: 'eye', title: 'Referrer-Policy', v: 'Limits URLs leaked to other sites in the Referer header.' },
            { icon: 'key', title: 'Permissions-Policy', v: 'Disables powerful features such as camera or geolocation you do not use.' },
          ] },
          { t: 'code', lang: 'nginx', v: `# Adding a baseline of headers in nginx (server block)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
# CSP: only our own origin for everything, no inline scripts, no framing
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; frame-ancestors 'none'" always;` },
          { t: 'term', title: 'auditing headers on your lab site', lines: [
            { k: 'cmd', v: 'curl -sI https://lab.local/ | grep -iE "strict|content-security|nosniff|frame|referrer"' },
            { k: 'ok', v: 'strict-transport-security: max-age=31536000; includeSubDomains' },
            { k: 'ok', v: 'x-content-type-options: nosniff' },
            { k: 'ok', v: 'referrer-policy: strict-origin-when-cross-origin' },
            { k: 'warn', v: 'content-security-policy: default-src * \'unsafe-inline\'   (too permissive)' },
            { k: 'err', v: 'frame protections: MISSING (clickjacking possible)' },
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Inspect cookies', v: 'Open DevTools, Application tab, Cookies. Check which have HttpOnly, Secure and SameSite.' },
            { title: 'Grade headers', v: 'Fetch your own lab site headers with curl -sI and tick off the six above.' },
            { title: 'Try CSP in report mode', v: 'Use Content-Security-Policy-Report-Only first and watch the console for violations before enforcing.' },
          ] },
          { t: 'quiz', q: 'Which cookie attribute best limits session theft through an XSS bug?', options: ['Secure', 'HttpOnly', 'Path=/', 'Max-Age'], answer: 1, why: 'HttpOnly hides the cookie from document.cookie, so injected script cannot read it (though it can still act as the user).' },
          { t: 'sources', v: [{ label: 'MDN CORS', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS', note: 'Preflight, credentials, headers' }, { label: 'OWASP Secure Headers', url: 'https://owasp.org/www-project-secure-headers/', note: 'Recommended headers and values' }] },
        ],
      },
      {
        id: 'nw-14-proxies-cdn',
        title: 'N14. Proxies, load balancers, CDNs & web servers',
        mins: 17,
        icon: 'server',
        blocks: [
          { t: 'p', v: 'Real sites rarely put one server directly on the internet. Between you and the application sit layers that cache, balance, encrypt and filter. Understanding them explains odd behaviour (why the client IP looks wrong, why a fix does not show up) and shows you where defences belong.' },
          { t: 'badges', v: [{ icon: 'server', label: 'nginx' }, { icon: 'repeat', label: 'Load balancing' }, { icon: 'globe', label: 'CDN' }, { icon: 'lock', label: 'TLS termination' }] },
          { t: 'visual', id: 'load-balancer', caption: 'A load balancer spreads requests across healthy backends.' },
          { t: 'h', v: 'Forward vs reverse proxies' },
          { t: 'table', head: ['Type', 'Sits in front of', 'Purpose'], rows: [
            ['Forward proxy', 'Clients', 'Filtering, caching and anonymity for users (corporate proxy, VPN-like)'],
            ['Reverse proxy', 'Servers', 'Hides backends, terminates TLS, caches, routes by host/path'],
            ['Load balancer', 'A pool of servers', 'Distributes load and removes failed nodes'],
            ['CDN', 'Whole site, globally', 'Serves cached copies from edge locations near users, absorbs attacks'],
          ] },
          { t: 'visual', id: 'proxy-intercept', caption: 'A proxy sees and can modify traffic it terminates, which is why trust matters.' },
          { t: 'h', v: 'nginx as a reverse proxy and load balancer' },
          { t: 'code', lang: 'nginx', v: `# /etc/nginx/conf.d/lab.conf  (your own lab server)
upstream app_pool {
    least_conn;                          # send to the least busy backend
    server 10.0.0.11:8080 max_fails=3 fail_timeout=10s;   # passive health check
    server 10.0.0.12:8080 max_fails=3 fail_timeout=10s;
}

proxy_cache_path /var/cache/nginx keys_zone=cache1:10m max_size=100m;

server {
    listen 443 ssl http2;
    server_name lab.local;
    ssl_certificate     /etc/ssl/lab.crt;    # TLS ends HERE
    ssl_certificate_key /etc/ssl/lab.key;

    location /static/ {
        proxy_cache cache1;
        proxy_cache_valid 200 10m;           # cache good responses 10 minutes
        proxy_pass http://app_pool;
    }
    location / {
        proxy_pass http://app_pool;          # plain HTTP to the backend
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;   # preserve real client IP
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}` },
          { t: 'h', v: 'Health checks and TLS termination' },
          { t: 'p', v: 'Passive checks (above) notice failures from real traffic. Active checks poll an endpoint such as /healthz every few seconds and pull a node out of rotation when it fails. Where TLS terminates is an architecture decision: at the edge/proxy (simple, enables inspection and caching, but the internal hop is plain text), or re-encrypted to the backend (end-to-end, more CPU and certificate management), or passed through untouched at layer 4 (proxy cannot read HTTP). Zero-trust designs prefer encrypting the internal hop too.' },
          { t: 'cards', v: [
            { icon: 'eye', title: 'Real client IP', v: 'Behind a proxy, the TCP source is the proxy. Read X-Forwarded-For only from proxies you trust, since clients can forge it.' },
            { icon: 'repeat', title: 'Cache invalidation', v: 'Stale content after a deploy? Purge the CDN, or use versioned file names like app.3f9a.js.' },
            { icon: 'shield', title: 'Edge defences', v: 'CDNs and WAFs absorb DDoS and filter bad requests, but origin servers must reject direct internet traffic.' },
          ] },
          { t: 'term', title: 'validating and reloading nginx', lines: [
            { k: 'cmd', v: 'sudo nginx -t' },
            { k: 'ok', v: 'nginx: the configuration file /etc/nginx/nginx.conf syntax is ok' },
            { k: 'ok', v: 'nginx: configuration file /etc/nginx/nginx.conf test is successful' },
            { k: 'cmd', v: 'sudo systemctl reload nginx' },
            { k: 'cmd', v: 'curl -sI https://lab.local/static/logo.png | grep -i x-cache' },
            { k: 'warn', v: 'x-cache: MISS   (first request fills the cache)' },
            { k: 'ok', v: 'x-cache: HIT    (second request served from cache)' },
            { k: 'err', v: '502 Bad Gateway   <- what you see when all upstreams are down' },
          ] },
          { t: 'note', kind: 'tip', v: 'Always run nginx -t before reload. A syntax error caught by the test costs nothing; one discovered in production costs an outage.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Start two backends', v: 'In a lab VM, run python3 -m http.server 8080 and 8081 in separate directories with different index files.' },
            { title: 'Balance them', v: 'Point an upstream block at both, reload nginx, and curl repeatedly to watch the responses alternate.' },
            { title: 'Break one', v: 'Stop one backend and confirm traffic keeps flowing to the survivor.' },
          ] },
          { t: 'quiz', q: 'Behind a reverse proxy, your app logs every client as 10.0.0.5. Why, and what is the fix?', options: ['The clients are all on the same LAN', 'That is the proxy; pass and trust X-Forwarded-For from it', 'DNS is misconfigured', 'TLS is broken'], answer: 1, why: 'The TCP connection comes from the proxy. The proxy must forward the real IP in a header that the app trusts only from that proxy.' },
          { t: 'sources', v: [{ label: 'nginx docs', url: 'https://nginx.org/en/docs/', note: 'proxy_pass, upstream, proxy_cache' }, { label: 'Cloudflare Learning', url: 'https://www.cloudflare.com/learning/', note: 'CDN and load balancing explained' }] },
        ],
      },
      {
        id: 'nw-15-apis-realtime',
        title: 'N15. APIs & real-time communication',
        mins: 18,
        icon: 'code',
        blocks: [
          { t: 'p', v: 'Modern apps are mostly APIs: your phone app, a website and another company\'s service all talk to servers through structured requests. This lesson compares the main styles, then covers how live data gets pushed to clients, and how APIs decide who is allowed in.' },
          { t: 'badges', v: [{ icon: 'code', label: 'REST & JSON' }, { icon: 'layers', label: 'GraphQL' }, { icon: 'zap', label: 'WebSockets' }, { icon: 'key', label: 'OAuth2 / JWT' }] },
          { t: 'visual', id: 'api-layers', caption: 'Client, gateway, service and data store: every layer needs its own checks.' },
          { t: 'h', v: 'Choosing an API style' },
          { t: 'table', head: ['Style', 'Shape', 'Strength', 'Watch out for'], rows: [
            ['REST + JSON', 'Resources at URLs, verbs as methods', 'Simple, cacheable, universal', 'Over/under-fetching, many round trips'],
            ['GraphQL', 'One endpoint, client specifies fields', 'Fetch exactly what you need', 'Expensive nested queries, introspection exposure'],
            ['gRPC', 'Binary Protocol Buffers over HTTP/2', 'Fast, typed contracts, streaming', 'Harder to debug by hand, browser needs a proxy'],
          ] },
          { t: 'code', lang: 'bash', v: `# REST: resource in the URL, method is the action (your own lab API)
curl -s https://lab.local/api/users/42
curl -s -X PATCH https://lab.local/api/users/42 \\
  -H "Content-Type: application/json" -d '{"email":"a@example.test"}'

# GraphQL: one POST, you choose the fields
curl -s https://lab.local/graphql -H "Content-Type: application/json" \\
  -d '{"query":"{ user(id: 42) { name email } }"}'` },
          { t: 'code', lang: 'json', v: `{
  "id": 42,
  "name": "Ada",
  "roles": ["reader"],
  "links": { "self": "/api/users/42" }
}` },
          { t: 'h', v: 'Getting data pushed to the client' },
          { t: 'cards', v: [
            { icon: 'repeat', title: 'Polling', v: 'Ask every few seconds. Simple but wasteful and laggy.' },
            { icon: 'zap', title: 'WebSockets', v: 'One HTTP request upgrades (101) to a persistent two-way channel. Ideal for chat and games. Validate the Origin header on the upgrade.' },
            { icon: 'bell', title: 'Server-Sent Events', v: 'One-way server to browser stream over plain HTTP with auto-reconnect. Perfect for notifications and feeds.' },
            { icon: 'link', title: 'Webhooks', v: 'Server-to-server callbacks: service A POSTs to your URL when something happens. Verify the signature on every one.' },
          ] },
          { t: 'h', v: 'Rate limits and API authentication' },
          { t: 'p', v: 'Rate limiting (answering 429 Too Many Requests with a Retry-After header) protects against brute force, scraping and cost blow-ups. For identity, API keys are simple secrets identifying an app; OAuth2 lets a user grant a third-party app limited access (scopes) without sharing their password, issuing short-lived access tokens; JWTs are signed tokens carrying claims that a server can verify without a database lookup.' },
          { t: 'note', kind: 'warn', v: 'A JWT is signed, not encrypted: anyone can read its payload. Never put secrets in it, always verify the signature and algorithm server-side, check exp, and keep lifetimes short.' },
          { t: 'term', title: 'an API under rate limit', lines: [
            { k: 'cmd', v: 'for i in $(seq 1 120); do curl -s -o /dev/null -w "%{http_code}\\n" https://lab.local/api/ping; done | sort | uniq -c' },
            { k: 'ok', v: '100 200' },
            { k: 'warn', v: ' 20 429' },
            { k: 'cmd', v: 'curl -sI https://lab.local/api/ping | grep -i -E "retry-after|ratelimit"' },
            { k: 'out', v: 'retry-after: 30' },
            { k: 'out', v: 'x-ratelimit-remaining: 0' },
            { k: 'err', v: 'HTTP/1.1 401 Unauthorized   <- request without a valid token' },
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Hit a public JSON API', v: 'curl -s https://api.github.com/zen or another open API and pipe JSON through python3 -m json.tool.' },
            { title: 'Decode a JWT safely', v: 'Take a sample token (use a dummy one) and base64-decode the middle segment to see it is readable.' },
            { title: 'Watch an SSE stream', v: 'Run curl -N against your own lab endpoint returning text/event-stream and see events arrive live.' },
          ] },
          { t: 'quiz', q: 'Which option gives a persistent, two-way channel between browser and server?', options: ['Server-Sent Events', 'Webhook', 'WebSocket', 'Polling'], answer: 2, why: 'WebSockets upgrade one HTTP connection to full-duplex. SSE is one-way; webhooks are server-to-server; polling repeats requests.' },
          { t: 'sources', v: [{ label: 'MDN WebSockets API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', note: 'Connecting, messages, close' }, { label: 'MDN Web Security', url: 'https://developer.mozilla.org/en-US/docs/Web/Security', note: 'Authentication and API safety basics' }] },
        ],
      },
      {
        id: 'nw-16-page-load',
        title: 'N16. What happens when you type a URL',
        mins: 20,
        icon: 'flag',
        blocks: [
          { t: 'p', v: 'This is the classic question because answering it well touches everything in the course. You type https://example.com and press Enter. Within a fraction of a second, about a dozen systems cooperate. Here is the complete timeline, stitched together from the earlier lessons.' },
          { t: 'badges', v: [{ icon: 'search', label: 'DNS' }, { icon: 'link', label: 'TCP' }, { icon: 'lock', label: 'TLS' }, { icon: 'globe', label: 'HTTP' }, { icon: 'layout', label: 'Rendering' }] },
          { t: 'visual', id: 'web-stack', caption: 'From URL to pixels: every layer contributes a slice of the wait.' },
          { t: 'h', v: '1. Name to address: DNS' },
          { t: 'p', v: 'The browser parses the URL (scheme, host, path). It checks its own cache, then the OS cache, then asks the configured resolver, which walks root, TLD and authoritative servers if needed.' },
          { t: 'img', id: 'net:dns-lookup', caption: 'DNS: resolver walks the hierarchy and returns an IP.' },
          { t: 'h', v: '2. Connect: TCP' },
          { t: 'p', v: 'With an IP in hand, the browser opens a TCP connection (SYN, SYN-ACK, ACK), costing one round trip. HTTP/3 replaces this with QUIC, merging transport and crypto setup.' },
          { t: 'img', id: 'net:tcp-handshake', caption: 'The three-way handshake establishes sequence numbers on both sides.' },
          { t: 'h', v: '3. Secure: TLS' },
          { t: 'img', id: 'net:tls-handshake', caption: 'Certificate check and key agreement before any HTTP is sent.' },
          { t: 'h', v: '4. Ask: HTTP' },
          { t: 'p', v: 'Now the request finally goes out: GET / with Host, cookies and Accept headers. Any proxy, CDN cache or load balancer on the way may answer or forward it. The origin returns 200 and the HTML.' },
          { t: 'table', head: ['Phase', 'Approx. cost', 'Reduced by'], rows: [
            ['DNS lookup', '0 to 100+ ms', 'Caching, fast resolver, dns-prefetch'],
            ['TCP connect', '1 RTT', 'Keep-alive, preconnect, HTTP/3'],
            ['TLS handshake', '1 RTT (TLS 1.3)', 'TLS 1.3, session resumption'],
            ['Request to first byte (TTFB)', 'Server time + 1 RTT', 'CDN, caching, efficient backend'],
            ['Download HTML', 'Size / bandwidth', 'Compression (gzip/brotli)'],
            ['Render and scripts', 'CPU bound', 'Less JS, defer, lazy-load'],
          ] },
          { t: 'h', v: '5. Parse and render' },
          { t: 'steps', v: [
            { title: 'Build the DOM', v: 'The HTML parser turns tags into a tree. Discovering link, script and img tags triggers more requests.' },
            { title: 'Build the CSSOM', v: 'CSS is parsed into a style tree. CSS blocks rendering because the browser must not paint unstyled content.' },
            { title: 'Run JavaScript', v: 'Scripts can modify both trees. Plain script tags block parsing; defer and async avoid that.' },
            { title: 'Layout', v: 'The browser computes size and position of every box.' },
            { title: 'Paint and composite', v: 'Pixels are drawn in layers and the GPU composes the final frame.' },
          ] },
          { t: 'h', v: 'Core Web Vitals' },
          { t: 'cards', v: [
            { icon: 'layout', title: 'LCP', v: 'Largest Contentful Paint: when the main content appears. Aim for 2.5 s or less.' },
            { icon: 'zap', title: 'INP', v: 'Interaction to Next Paint: responsiveness to clicks and taps. Aim for 200 ms or less.' },
            { icon: 'puzzle', title: 'CLS', v: 'Cumulative Layout Shift: how much the page jumps around. Aim for 0.1 or less.' },
          ] },
          { t: 'code', lang: 'bash', v: `# Break the timeline into numbers with curl's timing variables
curl -s -o /dev/null https://example.com/ -w \\
"dns:      %{time_namelookup}s\\nconnect:  %{time_connect}s\\ntls:      %{time_appconnect}s\\nttfb:     %{time_starttransfer}s\\ntotal:    %{time_total}s\\n"
# Each value is cumulative: subtract the previous one to get that phase alone` },
          { t: 'term', title: 'the timeline in real numbers', lines: [
            { k: 'cmd', v: 'curl -s -o /dev/null https://example.com/ -w "dns %{time_namelookup} connect %{time_connect} tls %{time_appconnect} ttfb %{time_starttransfer} total %{time_total}\\n"' },
            { k: 'ok', v: 'dns 0.012' },
            { k: 'ok', v: 'connect 0.031   (TCP cost about 19 ms)' },
            { k: 'ok', v: 'tls 0.058       (TLS cost about 27 ms)' },
            { k: 'warn', v: 'ttfb 0.412      (server think time about 354 ms: slow backend)' },
            { k: 'out', v: 'total 0.436' },
            { k: 'err', v: 'A TTFB this high points at the application or database, not the network' },
          ] },
          { t: 'note', kind: 'tip', v: 'When a site feels slow, measure before guessing. The phase with the biggest number tells you whether to look at DNS, the network, TLS, the server, or the front-end code.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Time it', v: 'Run the curl -w command against a few sites you use and compare where the time goes.' },
            { title: 'Open the waterfall', v: 'In browser DevTools, Network tab, reload and hover a request to see DNS, connect, SSL, waiting, and download segments.' },
            { title: 'Run Lighthouse', v: 'Use the Lighthouse panel on your own site to see LCP, INP and CLS and the suggested fixes.' },
          ] },
          { t: 'quiz', q: 'curl shows time_connect 0.030 and time_appconnect 0.058. How long did the TLS handshake take?', options: ['58 ms', '30 ms', '28 ms', '88 ms'], answer: 2, why: 'Values are cumulative, so TLS cost is appconnect minus connect: 58 - 30 = 28 ms.' },
          { t: 'sources', v: [{ label: 'web.dev', url: 'https://web.dev/', note: 'Core Web Vitals and performance guides' }, { label: 'MDN HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', note: 'Request/response lifecycle' }] },
        ],
      },
    ],
  },
]
