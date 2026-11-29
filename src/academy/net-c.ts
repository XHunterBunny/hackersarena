import type { Chapter } from './types'

export const netC: Chapter[] = [
  {
    title: '05 · Packet analysis & tools',
    lessons: [
      {
        id: 'nw-17-packet-capture',
        title: 'N17. Packet capture: tcpdump and Wireshark',
        mins: 25,
        icon: 'eye',
        blocks: [
          {
            t: 'p',
            v: 'Every network story eventually ends with the same question: what actually went over the wire? A packet capture is the ground truth. Logs tell you what software thought happened; a capture shows the bytes. In this lesson you will learn to record traffic with tcpdump, inspect it in Wireshark, and read the three things you will see most often: a TCP handshake, a DNS lookup and an HTTP exchange.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'eye', label: 'tcpdump' },
              { icon: 'search', label: 'Wireshark' },
              { icon: 'layers', label: 'BPF filters' },
              { icon: 'lock', label: 'Legal & privacy' },
            ],
          },
          { t: 'img', id: 'net:tcp-handshake', caption: 'The TCP three-way handshake: this is exactly the SYN, SYN/ACK, ACK sequence you will spot in a capture.' },
          { t: 'h', v: 'How capturing works' },
          {
            t: 'p',
            v: 'A capture tool asks the operating system to hand it a copy of frames seen by a network interface. On a switched network you normally see only your own traffic plus broadcasts, which is why capturing is mostly a tool for your own machine, a mirror (SPAN) port you control, or a lab. Capturing needs elevated privileges because raw frames include everyone using that interface.',
          },
          { t: 'h', v: 'tcpdump essentials' },
          {
            t: 'code',
            lang: 'bash',
            v: `# list interfaces tcpdump can use
sudo tcpdump -D

# capture 20 packets on eth0, no name resolution (-n), verbose header info
sudo tcpdump -i eth0 -n -c 20

# save to a file for Wireshark (-w), keep whole packets (-s 0)
sudo tcpdump -i eth0 -s 0 -w lab.pcap

# read it back later (no privileges needed to read a file)
tcpdump -n -r lab.pcap

# capture filter examples (BPF syntax, applied while capturing)
sudo tcpdump -i eth0 -n host 10.0.0.20 and tcp port 443
sudo tcpdump -i eth0 -n udp port 53
sudo tcpdump -i eth0 -n 'tcp[tcpflags] & tcp-syn != 0'`,
          },
          {
            t: 'term',
            title: 'tcpdump on the lab VM',
            lines: [
              { k: 'cmd', v: 'sudo tcpdump -i eth0 -n -c 6 host example.test or port 53' },
              { k: 'out', v: 'listening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes' },
              { k: 'out', v: '10:02:11.120 IP 10.0.0.15.52344 > 10.0.0.1.53: 41212+ A? example.test. (30)' },
              { k: 'out', v: '10:02:11.123 IP 10.0.0.1.53 > 10.0.0.15.52344: 41212 1/0/0 A 192.0.2.10 (46)' },
              { k: 'out', v: '10:02:11.124 IP 10.0.0.15.40112 > 192.0.2.10.80: Flags [S], seq 3021, win 64240' },
              { k: 'ok', v: '10:02:11.140 IP 192.0.2.10.80 > 10.0.0.15.40112: Flags [S.], seq 881, ack 3022' },
              { k: 'ok', v: '10:02:11.140 IP 10.0.0.15.40112 > 192.0.2.10.80: Flags [.], ack 882' },
              { k: 'warn', v: '10:02:11.141 IP 10.0.0.15.40112 > 192.0.2.10.80: Flags [P.], GET / HTTP/1.1 (plain text!)' },
            ],
          },
          { t: 'h', v: 'Capture filters vs display filters' },
          {
            t: 'p',
            v: 'This is the most common beginner confusion. A capture filter uses BPF syntax and decides what is saved at all; anything it drops is gone forever. A display filter is a Wireshark feature that hides packets already in the file; nothing is lost. Capture narrow when traffic is huge, display-filter when exploring.',
          },
          {
            t: 'table',
            head: ['Goal', 'Capture filter (BPF)', 'Display filter (Wireshark)'],
            rows: [
              ['One host', 'host 10.0.0.20', 'ip.addr == 10.0.0.20'],
              ['DNS only', 'udp port 53', 'dns'],
              ['HTTPS port', 'tcp port 443', 'tcp.port == 443'],
              ['Only SYN packets', 'tcp[tcpflags] & tcp-syn != 0', 'tcp.flags.syn == 1 && tcp.flags.ack == 0'],
              ['HTTP requests', 'tcp port 80', 'http.request'],
              ['Retransmissions', '(not available)', 'tcp.analysis.retransmission'],
            ],
          },
          { t: 'img', id: 'net:ipv4-header', caption: 'Fields Wireshark decodes for every IPv4 packet: TTL, protocol, source and destination.' },
          { t: 'h', v: 'Reading a trace: handshake, DNS, HTTP' },
          {
            t: 'list',
            v: [
              'Handshake: client sends SYN, server replies SYN/ACK, client sends ACK. Three packets, then data. A SYN with no reply means filtered or down; a RST reply means the port is closed.',
              'DNS: a UDP query from a high source port to port 53, then a response with the same transaction ID. Look at the answer section and the response code (NOERROR, NXDOMAIN).',
              'HTTP: after the handshake, plain HTTP shows the request line, headers and body in readable text. Use Follow TCP Stream in Wireshark to read the conversation in order.',
              'TLS: after the handshake you see ClientHello and ServerHello (the server name is often visible in SNI), then encrypted application data. You cannot read the content, which is the point.',
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Only capture on networks and machines you own or have written permission to monitor. Intercepting other peoples traffic can breach wiretapping and privacy laws in many countries. Captures often contain passwords, cookies and personal data, so store .pcap files securely and delete them when done.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Start a capture', v: 'On your own lab VM run: sudo tcpdump -i any -n -w first.pcap port 53 or port 80' },
              { title: 'Generate traffic', v: 'In a second terminal run: curl -s http://example.test/ (or any lab web server you run).' },
              { title: 'Stop and open', v: 'Press Ctrl+C, then open first.pcap in Wireshark.' },
              { title: 'Find the handshake', v: 'Apply the display filter tcp.flags.syn == 1 and identify the three packets that follow.' },
              { title: 'Follow the stream', v: 'Right-click an HTTP packet, choose Follow, TCP Stream, and read the request in plain text. Note what an eavesdropper could see.' },
            ],
          },
          {
            t: 'quiz',
            q: 'You captured with a capture filter of "tcp port 80" but now need to look at DNS. What is the situation?',
            options: [
              'Apply a display filter of dns and it will appear',
              'The DNS packets were never saved, so you must capture again',
              'Wireshark can rebuild them from the TCP data',
            ],
            answer: 1,
            why: 'Capture filters discard packets at capture time. Display filters only hide what is already in the file.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Wireshark wiki', url: 'https://wiki.wireshark.org/', note: 'Filter references and sample captures.' },
              { label: 'tcpdump manual', url: 'https://www.tcpdump.org/manpages/tcpdump.1.html', note: 'All options and the BPF expression syntax.' },
            ],
          },
        ],
      },
      {
        id: 'nw-18-netcat-nmap',
        title: 'N18. Everyday tools: ss, netcat and nmap',
        mins: 25,
        icon: 'search',
        blocks: [
          {
            t: 'p',
            v: 'Before you defend a network you must know what it exposes. Three tools answer that from different angles: ss shows what a machine is listening on from the inside, nc (netcat) lets you talk to a single port by hand, and nmap maps hosts and ports from the outside. Used on your own lab they are the fastest way to spot forgotten services.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'server', label: 'ss / netstat' },
              { icon: 'terminal', label: 'netcat' },
              { icon: 'search', label: 'nmap' },
              { icon: 'flag', label: 'Authorisation' },
            ],
          },
          { t: 'visual', id: 'recon-funnel', caption: 'Discovery narrows from hosts, to open ports, to services, to versions.' },
          { t: 'h', v: 'Inside view: ss' },
          {
            t: 'code',
            lang: 'bash',
            v: `# listening TCP and UDP sockets, numeric, with owning process
sudo ss -tulpn

# established TCP connections only
ss -tn state established

# who is listening on port 22?
sudo ss -ltnp 'sport = :22'

# old tool, same idea
netstat -tulpn`,
          },
          {
            t: 'p',
            v: 'The address column matters. 127.0.0.1:5432 means only local programs can connect. 0.0.0.0:5432 or [::]:5432 means every interface, including the network. A database bound to 0.0.0.0 by accident is a classic exposure.',
          },
          {
            t: 'term',
            title: 'ss -tulpn on a lab server',
            lines: [
              { k: 'cmd', v: 'sudo ss -tulpn' },
              { k: 'out', v: 'Netid State  Local Address:Port  Process' },
              { k: 'ok', v: 'tcp   LISTEN 127.0.0.1:5432     users:(("postgres",pid=812))' },
              { k: 'ok', v: 'tcp   LISTEN 0.0.0.0:22         users:(("sshd",pid=640))' },
              { k: 'warn', v: 'tcp   LISTEN 0.0.0.0:8080       users:(("python3",pid=2291))' },
              { k: 'err', v: 'tcp   LISTEN 0.0.0.0:6379       users:(("redis-server",pid=933))' },
              { k: 'out', v: 'udp   UNCONN 127.0.0.53:53      users:(("systemd-resolve",pid=511))' },
            ],
          },
          { t: 'h', v: 'Talking to a port: netcat' },
          {
            t: 'code',
            lang: 'bash',
            v: `# is port 443 reachable on my lab host? (-z = just connect, -v = verbose)
nc -zv lab.local 443

# tiny listener in one terminal...
nc -l 9000
# ...and a client in another; type text and it appears on both sides
nc 127.0.0.1 9000

# talk raw HTTP to your own web server to see the protocol
printf 'GET / HTTP/1.0

' | nc lab.local 80`,
          },
          {
            t: 'note',
            kind: 'info',
            v: 'netcat is a debugging Swiss army knife. Seeing how bare the conversation is (plain text in, plain text out) is a great way to internalise that protocols are just agreed text or bytes on a socket.',
          },
          { t: 'h', v: 'Outside view: nmap basics' },
          {
            t: 'code',
            lang: 'bash',
            v: `# 1) host discovery only (ping scan): which lab hosts are up?
nmap -sn 10.0.0.0/24

# 2) default scan of the 1000 most common TCP ports on ONE lab host
nmap 10.0.0.20

# 3) add service/version detection and save results
nmap -sV -oN lab20.txt 10.0.0.20

# 4) check every TCP port on your own server
nmap -p- 10.0.0.20`,
          },
          {
            t: 'table',
            head: ['nmap state', 'Meaning', 'Defender takeaway'],
            rows: [
              ['open', 'A service answered the probe', 'Is it intended? Is it patched?'],
              ['closed', 'Host replied, nothing listening (RST)', 'Reachable but unused'],
              ['filtered', 'No reply; a firewall is dropping probes', 'Firewall is working'],
              ['open|filtered', 'Could not tell (common with UDP)', 'Verify from the inside with ss'],
            ],
          },
          {
            t: 'term',
            title: 'nmap against a lab host you own',
            lines: [
              { k: 'cmd', v: 'nmap -sV 10.0.0.20' },
              { k: 'out', v: 'Starting Nmap 7.9x ( https://nmap.org )' },
              { k: 'out', v: 'Nmap scan report for 10.0.0.20' },
              { k: 'ok', v: '22/tcp   open  ssh     OpenSSH 9.x' },
              { k: 'ok', v: '80/tcp   open  http    nginx 1.2x' },
              { k: 'warn', v: '8080/tcp open  http    SimpleHTTPServer (forgotten dev server?)' },
              { k: 'err', v: '6379/tcp open  redis   Redis key-value store (should be localhost only)' },
              { k: 'out', v: 'Nmap done: 1 IP address (1 host up) scanned in 7.42 seconds' },
            ],
          },
          { t: 'h', v: 'Scan etiquette and authorisation' },
          {
            t: 'list',
            v: [
              'Get written permission for anything you do not personally own. "It was only a ping scan" is not a defence.',
              'Prefer scanning from inside your lab, and tell your teammates or family before scanning a shared network.',
              'Start gentle: host discovery first, then a limited port list, then version detection. Aggressive timing can crash fragile devices such as printers and old IoT gear.',
              'Keep the output. Comparing this weeks scan with last months is how you notice a new open port.',
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Scanning systems you do not own or are not authorised to test can be illegal and will trigger abuse reports. Limit yourself to your own VMs and the 10.0.0.0/24 lab range, or to hosts named in a written scope.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Inventory from inside', v: 'Run sudo ss -tulpn on your lab VM and write down every listening port and its process.' },
              { title: 'Scan from outside', v: 'From a second lab VM run nmap -sV against the first. Compare the two lists.' },
              { title: 'Find the gaps', v: 'Any service listening on 0.0.0.0 that should be local only? Reconfigure it to bind 127.0.0.1 and scan again.' },
              { title: 'Save a baseline', v: 'Store the nmap -oN output in your notes with a date.' },
            ],
          },
          {
            t: 'quiz',
            q: 'ss shows a database listening on 0.0.0.0:5432 but it only needs to serve a local app. Best fix?',
            options: [
              'Nothing; ports are safe unless nmap finds them',
              'Bind it to 127.0.0.1 (and firewall the port as defence in depth)',
              'Rename the port to 5433',
            ],
            answer: 1,
            why: 'Reduce exposure at the source by binding to localhost, then add a firewall rule as a second layer. Obscurity alone does not help.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Nmap Network Scanning (free book)', url: 'https://nmap.org/book/', note: 'Chapters on host discovery, port states and legal issues.' },
              { label: 'Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'ss(8) and nc documentation.' },
            ],
          },
        ],
      },
      {
        id: 'nw-19-curl-dig-ssh',
        title: 'N19. Power-user toolbox: curl, dig, ssh, rsync, mtr',
        mins: 28,
        icon: 'terminal',
        blocks: [
          {
            t: 'p',
            v: 'Five command-line tools cover most day-to-day network work: curl talks HTTP, dig inspects DNS, ssh gives secure remote access and tunnels, rsync copies files efficiently, and mtr combines ping and traceroute. Learn a handful of recipes for each and you can diagnose most problems in minutes.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'globe', label: 'curl' },
              { icon: 'search', label: 'dig' },
              { icon: 'key', label: 'ssh tunnels' },
              { icon: 'repeat', label: 'rsync' },
              { icon: 'map', label: 'mtr' },
            ],
          },
          { t: 'h', v: 'curl recipes' },
          {
            t: 'code',
            lang: 'bash',
            v: `# headers only (HEAD request)
curl -I https://example.test/

# show request + response headers while fetching, hide body
curl -sv -o /dev/null https://example.test/

# follow redirects, fail on HTTP errors
curl -fL https://example.test/old

# bearer token (read it from an env var, never paste secrets into history)
curl -H "Authorization: Bearer $API_TOKEN" https://api.example.test/v1/me

# basic auth prompts for the password
curl -u alice https://example.test/admin

# POST JSON
curl -X POST -H 'Content-Type: application/json' -d '{"name":"lab"}' https://api.example.test/v1/items

# timing breakdown with -w
curl -s -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}
' https://example.test/`,
          },
          {
            t: 'term',
            title: 'curl timing on a slow endpoint',
            lines: [
              { k: 'cmd', v: "curl -s -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n' https://example.test/" },
              { k: 'out', v: 'dns=0.004 connect=0.031 tls=0.078 ttfb=1.940 total=1.962' },
              { k: 'warn', v: 'Reading: DNS, TCP and TLS are fast. The 1.9s gap before the first byte is the server thinking.' },
              { k: 'ok', v: 'Conclusion: the network is fine, look at the application.' },
            ],
          },
          { t: 'h', v: 'dig and nslookup deep dive' },
          { t: 'img', id: 'net:dns-lookup', caption: 'Resolver walk: dig +trace follows this path step by step from the root.' },
          {
            t: 'code',
            lang: 'bash',
            v: `# simple answers
dig example.test A +short
dig example.test MX +short
dig example.test TXT +short

# ask a specific resolver (compare your ISP with a public one)
dig @1.1.1.1 example.test A

# full walk from the root servers
dig +trace example.test

# reverse lookup (PTR)
dig -x 192.0.2.10 +short

# what does the authoritative server say? (look at the flags: aa)
dig @ns1.example.test example.test SOA

# nslookup equivalent
nslookup -type=MX example.test`,
          },
          {
            t: 'table',
            head: ['dig output clue', 'Meaning'],
            rows: [
              ['status: NOERROR', 'Query worked (answer section may still be empty)'],
              ['status: NXDOMAIN', 'The name does not exist'],
              ['status: SERVFAIL', 'Resolver could not get a valid answer (often DNSSEC or broken nameserver)'],
              ['flags: aa', 'Answer came from the authoritative server'],
              ['TTL number', 'Seconds the record may be cached; explains slow propagation'],
            ],
          },
          { t: 'h', v: 'ssh tunnels, explained safely' },
          {
            t: 'p',
            v: 'An SSH tunnel wraps another connection inside an encrypted SSH session. It is a legitimate admin technique, for example reaching an internal database without opening its port to the internet. Because it can also bypass firewall policy, only use it on systems you administer and within your organisations rules.',
          },
          {
            t: 'table',
            head: ['Type', 'Flag', 'Idea', 'Typical legitimate use'],
            rows: [
              ['Local', '-L', 'A local port forwards through the server to a target', 'Reach an internal admin page or database from a laptop'],
              ['Remote', '-R', 'A port on the server forwards back to your side', 'Demo a local dev site to a teammate on your own lab'],
              ['Dynamic', '-D', 'A local SOCKS proxy; apps choose destinations', 'Browse an internal lab network through a jump host'],
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# local forward: localhost:5433 -> db.lab.local:5432 via the jump host
ssh -L 5433:db.lab.local:5432 admin@jump.lab.local

# dynamic SOCKS proxy on localhost:1080
ssh -D 1080 -N admin@jump.lab.local

# jump host shortcut (ProxyJump)
ssh -J admin@jump.lab.local admin@10.0.0.30

# rsync over ssh: only changed files, compressed, keep permissions
rsync -avz --progress ./site/ admin@lab.local:/var/www/site/
rsync -avzn ./site/ admin@lab.local:/var/www/site/   # -n = dry run first

# mtr: per-hop loss and latency, report mode, 50 probes
mtr -rwc 50 example.test`,
          },
          {
            t: 'term',
            title: 'mtr report',
            lines: [
              { k: 'cmd', v: 'mtr -rwc 50 example.test' },
              { k: 'out', v: 'HOST                 Loss%  Snt  Avg  Best  Wrst' },
              { k: 'ok', v: '1. 10.0.0.1           0.0%   50  0.6   0.4   1.2' },
              { k: 'ok', v: '2. 198.51.100.1       0.0%   50  9.8   8.9  14.0' },
              { k: 'warn', v: '3. 198.51.100.9      40.0%   50 11.2  10.1  60.3' },
              { k: 'ok', v: '4. 203.0.113.5        0.0%   50 12.5  11.7  19.4' },
              { k: 'ok', v: '5. 192.0.2.10         0.0%   50 13.0  12.1  20.2' },
            ],
          },
          {
            t: 'note',
            kind: 'tip',
            v: 'Loss on one middle hop that disappears at later hops is usually a router deprioritising replies, not real packet loss. Real loss continues to the destination.',
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'When editing sshd_config or firewall rules, keep a second SSH session open and test a new one before closing the first. A typo can lock you out of a remote machine. Only tunnel through hosts you are authorised to administer.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Time a request', v: 'Run the curl -w command against a site you run and identify which phase is slowest.' },
              { title: 'Compare resolvers', v: 'Use dig @ with two resolvers for the same name. Do the TTLs differ?' },
              { title: 'Build a tunnel', v: 'Between two of your lab VMs, forward a local port to a web service on the second, then curl localhost on the first.' },
              { title: 'Dry-run a sync', v: 'Use rsync -avzn to preview a copy before running it for real.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Which ssh option creates a local SOCKS proxy?',
            options: ['-L', '-R', '-D'],
            answer: 2,
            why: '-D is dynamic forwarding (SOCKS). -L forwards one fixed local port to a target; -R exposes a port on the remote side.',
          },
          {
            t: 'sources',
            v: [
              { label: 'curl documentation', url: 'https://curl.se/docs/', note: 'Everything curl book and the -w variables list.' },
              { label: 'Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'ssh(1), rsync(1), dig and mtr references.' },
            ],
          },
        ],
      },
      {
        id: 'nw-20-wifi-vpn',
        title: 'N20. Wi-Fi and VPNs',
        mins: 24,
        icon: 'network',
        blocks: [
          {
            t: 'p',
            v: 'Wireless removes the cable, so anyone within radio range can hear your frames. All of Wi-Fi security is about making those overheard frames useless. Then we look at VPNs, which move trust from a network you do not control to an encrypted tunnel you do, and what they do and do not protect.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'network', label: '802.11' },
              { icon: 'lock', label: 'WPA2 / WPA3' },
              { icon: 'shield', label: 'VPN' },
              { icon: 'link', label: 'Split tunnel' },
            ],
          },
          { t: 'h', v: '802.11 basics' },
          {
            t: 'list',
            v: [
              'An access point (AP) advertises an SSID (network name) in beacon frames. Clients associate, then authenticate.',
              'Bands: 2.4 GHz has range but few clean channels; 5 and 6 GHz have speed and less interference but shorter reach.',
              'Everything is shared airtime. Management frames historically were unauthenticated, which is why features such as Protected Management Frames (802.11w) exist.',
              'A hidden SSID is not security; clients still reveal the name when they connect.',
            ],
          },
          { t: 'h', v: 'WPA2 vs WPA3 and open networks' },
          {
            t: 'table',
            head: ['Mode', 'How it protects', 'Weak spot', 'Advice'],
            rows: [
              ['Open', 'Nothing; traffic is unencrypted', 'Anyone nearby can read non-TLS traffic and run a fake AP', 'Avoid, or use a VPN and only HTTPS'],
              ['WPA2-Personal (PSK)', 'AES-CCMP with a key derived from passphrase', 'Weak passphrase can be guessed offline from a captured handshake', 'Long random passphrase (15+ chars)'],
              ['WPA3-Personal (SAE)', 'Password-authenticated key exchange; forward secrecy', 'Implementation bugs and transition-mode downgrades', 'Prefer WPA3 where all devices support it'],
              ['WPA2/3-Enterprise', 'Per-user credentials via 802.1X and RADIUS', 'Clients that skip server certificate checks', 'Validate the server cert on every client'],
              ['WEP / WPA (TKIP)', 'Obsolete', 'Broken', 'Retire the hardware or disable these modes'],
            ],
          },
          {
            t: 'note',
            kind: 'info',
            v: 'Why is open Wi-Fi risky? Other users can capture your frames, and an attacker can copy the SSID with their own access point (an evil twin) so your device connects to them. Modern HTTPS protects page content, but DNS lookups, which sites you visit and any non-TLS app traffic can still leak.',
          },
          {
            t: 'term',
            title: 'Checking your own Wi-Fi link (Linux)',
            lines: [
              { k: 'cmd', v: 'nmcli -f SSID,SECURITY,SIGNAL dev wifi list' },
              { k: 'out', v: 'SSID          SECURITY   SIGNAL' },
              { k: 'ok', v: 'HomeLab       WPA3       82' },
              { k: 'ok', v: 'OfficeGuest   WPA2       61' },
              { k: 'warn', v: 'CafeFreeWiFi  --         74' },
              { k: 'err', v: 'OldRouter     WEP        33' },
              { k: 'warn', v: 'Rule of thumb: anything showing -- or WEP should not carry sensitive data.' },
            ],
          },
          { t: 'h', v: 'VPN types' },
          { t: 'visual', id: 'proxy-intercept', caption: 'A tunnel hides traffic from the local network, but the tunnel endpoint sees it: you move trust, you do not remove it.' },
          {
            t: 'table',
            head: ['VPN', 'Layer / idea', 'Strengths', 'Watch out for'],
            rows: [
              ['WireGuard', 'Small modern codebase, UDP, public-key peers', 'Fast, simple config, easy to audit', 'Static peer IPs; plan key management and rotation'],
              ['IPsec (IKEv2)', 'Network layer suite, built into many OSes and routers', 'Mature, good for site-to-site links', 'Complex policy; mismatched proposals are a common fault'],
              ['OpenVPN', 'TLS-based, TCP or UDP, runs in user space', 'Flexible, works through restrictive firewalls on 443', 'Slower than WireGuard; more knobs to misconfigure'],
            ],
          },
          {
            t: 'code',
            lang: 'ini',
            v: `# /etc/wireguard/wg0.conf  (client side, lab example)
[Interface]
PrivateKey = <client-private-key>      # generate with: wg genkey
Address = 10.8.0.2/32
DNS = 10.8.0.1

[Peer]
PublicKey = <server-public-key>
Endpoint = vpn.example.test:51820
# Full tunnel: send everything through the VPN
AllowedIPs = 0.0.0.0/0, ::/0
# Split tunnel instead: only the lab network goes through the VPN
# AllowedIPs = 10.0.0.0/24
PersistentKeepalive = 25`,
          },
          { t: 'h', v: 'What a VPN does and does not protect' },
          {
            t: 'cards',
            v: [
              { icon: 'check', title: 'Protects', v: 'Traffic from eavesdroppers on the local Wi-Fi or ISP hop. Gives access to private internal networks. Hides your real IP from the sites you visit (they see the VPN exit).' },
              { icon: 'fire', title: 'Does not protect', v: 'Malware on your device, phishing, weak passwords, or what the VPN provider itself can see. It is not anonymity, and logged-in accounts still identify you.' },
              { icon: 'link', title: 'Split tunnelling', v: 'Only selected routes use the VPN. Faster and lighter, but traffic outside the tunnel is exposed to the local network, and a compromised device can bridge both sides.' },
              { icon: 'lock', title: 'DNS leaks', v: 'If DNS queries bypass the tunnel, the local network still sees which names you look up. Set the VPN DNS and test for leaks.' },
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Do not analyse or test other peoples wireless networks. Wi-Fi experiments belong on your own router and devices. When you change firewall or VPN routes on a remote machine, keep a second session open so a wrong AllowedIPs or route does not cut your access.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Audit your router', v: 'Log into your own router and confirm WPA2-AES or WPA3, a long passphrase, WPS disabled and up-to-date firmware.' },
              { title: 'Separate guests', v: 'Enable a guest network so visitors and IoT devices are isolated from your laptops.' },
              { title: 'Stand up WireGuard', v: 'Between two lab VMs, create a wg0 tunnel with AllowedIPs limited to the tunnel subnet and ping across it.' },
              { title: 'Check for leaks', v: 'With the tunnel up, compare the DNS server used (resolvectl status) to confirm queries go where you expect.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Which statement about a commercial VPN is correct?',
            options: [
              'It makes you anonymous and immune to malware',
              'It moves trust from the local network to the VPN provider',
              'It is required for HTTPS to work',
            ],
            answer: 1,
            why: 'A VPN hides traffic from the local network but the provider can see it. It does not stop malware, phishing or account tracking.',
          },
          {
            t: 'sources',
            v: [
              { label: 'WireGuard', url: 'https://www.wireguard.com/', note: 'Protocol overview, quick start and whitepaper.' },
              { label: 'NIST CSRC', url: 'https://csrc.nist.gov/', note: 'Guidance on wireless security and VPN deployment.' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: '06 · Defending networks',
    lessons: [
      {
        id: 'nw-21-firewalls-segmentation',
        title: 'N21. Firewalls and segmentation',
        mins: 28,
        icon: 'shield',
        blocks: [
          {
            t: 'p',
            v: 'A firewall is a rule-enforcing checkpoint between networks. Good firewall design is less about clever rules and more about a few principles: deny by default, allow only what a service needs, separate things that do not need to talk, and never trust a network just because it is inside. This lesson builds those ideas and ends with working rule sets for a small server.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'shield', label: 'Stateful' },
              { icon: 'layers', label: 'VLANs' },
              { icon: 'lock', label: 'Default deny' },
              { icon: 'server', label: 'nftables / ufw' },
            ],
          },
          { t: 'visual', id: 'firewall-zones', caption: 'Zones: internet, DMZ, internal LAN. Traffic only crosses zones through explicit rules.' },
          { t: 'h', v: 'Stateless vs stateful filtering' },
          {
            t: 'p',
            v: 'A stateless filter judges each packet alone, so you must write rules for both directions. A stateful firewall tracks connections: once an outbound request is allowed, the matching reply is automatically allowed as ESTABLISHED, while unsolicited inbound packets are dropped. That single feature is why home routers are reasonably safe by default.',
          },
          { t: 'img', id: 'net:nat', caption: 'NAT tracking table: the same connection-state idea that makes stateful filtering work.' },
          { t: 'h', v: 'Segmentation: DMZ, VLANs, zero trust' },
          {
            t: 'table',
            head: ['Concept', 'What it is', 'Why it helps'],
            rows: [
              ['DMZ', 'A separate zone for internet-facing servers', 'If the web server is compromised it cannot freely reach the internal LAN'],
              ['VLAN', 'Logical split of one switch into isolated layer-2 networks (802.1Q tags)', 'Staff, guests, cameras and servers stay in their own broadcast domain'],
              ['Inter-VLAN firewall', 'Routing between segments passes through filter rules', 'Isolation is only real if traffic between VLANs is filtered'],
              ['Zero trust', 'Authenticate and authorise every request; no implicit trust from location', 'A foothold inside the network does not grant broad access'],
              ['Micro-segmentation', 'Host-level rules between individual workloads', 'Limits lateral movement'],
            ],
          },
          { t: 'h', v: 'Default-deny example rule sets' },
          {
            t: 'p',
            v: 'The scenario: a small Linux web server at 10.0.0.20 that needs SSH from the admin subnet 10.0.0.0/24 and web traffic from anywhere. Everything else inbound is refused.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# ---- ufw (simplest) ----
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 10.0.0.0/24 to any port 22 proto tcp   # SSH, admin subnet only
sudo ufw allow 80,443/tcp                                   # web
sudo ufw limit 22/tcp                                       # optional: rate-limit SSH
sudo ufw enable
sudo ufw status verbose`,
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# ---- nftables (modern) : /etc/nftables.conf ----
table inet filter {
  chain input {
    type filter hook input priority 0; policy drop;       # default deny

    ct state established,related accept                   # replies to our traffic
    ct state invalid drop
    iif "lo" accept                                       # loopback
    ip protocol icmp icmp type echo-request limit rate 5/second accept
    ip saddr 10.0.0.0/24 tcp dport 22 accept              # SSH from admin subnet
    tcp dport { 80, 443 } accept                          # web
  }
  chain forward { type filter hook forward priority 0; policy drop; }
  chain output  { type filter hook output  priority 0; policy accept; }
}
# load: sudo nft -f /etc/nftables.conf   check: sudo nft list ruleset`,
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# ---- iptables (legacy, still common) ----
sudo iptables -P INPUT DROP
sudo iptables -A INPUT -i lo -j ACCEPT
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A INPUT -p tcp -s 10.0.0.0/24 --dport 22 -j ACCEPT
sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT
sudo iptables -L -n -v --line-numbers`,
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Lockout risk: setting a default-drop policy before the SSH allow rule exists will cut your own session. Keep a second SSH session open, add the allow rules first, test a brand new login, and on a remote box schedule a rollback (for example "sleep 300 && nft flush ruleset" in a separate shell) before applying risky changes. Only change firewalls on machines you administer.',
          },
          {
            t: 'term',
            title: 'Verifying the rules from another lab host',
            lines: [
              { k: 'cmd', v: 'sudo ufw status numbered' },
              { k: 'ok', v: '[ 1] 22/tcp          ALLOW IN    10.0.0.0/24' },
              { k: 'ok', v: '[ 2] 80,443/tcp      ALLOW IN    Anywhere' },
              { k: 'cmd', v: 'nmap -Pn -p 22,80,443,3306 10.0.0.20' },
              { k: 'ok', v: '80/tcp   open      http' },
              { k: 'ok', v: '443/tcp  open      https' },
              { k: 'warn', v: '22/tcp   filtered  ssh   (correct: scanning from outside the admin subnet)' },
              { k: 'ok', v: '3306/tcp filtered  mysql (default deny working)' },
            ],
          },
          {
            t: 'list',
            v: [
              'Order matters in rule lists: the first match wins in most firewalls, so put narrow allows before broad denies.',
              'Log drops sparingly (rate-limited) so logs stay useful, and do not forget egress: restricting outbound traffic limits what malware can do.',
              'Document every rule with a comment saying who asked for it and why; review them on a schedule.',
              'Filtering at the firewall never replaces patching; it reduces exposure while you patch.',
            ],
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Snapshot first', v: 'Take a VM snapshot and open two SSH sessions.' },
              { title: 'Allow before you deny', v: 'Add the SSH and web allow rules, then switch the default to deny.' },
              { title: 'Test from outside', v: 'From another lab host run nmap against your server and confirm only intended ports are open.' },
              { title: 'Break and fix', v: 'Remove the ESTABLISHED rule on the test VM, watch connections fail, then restore it to understand why state matters.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Why is the "ct state established,related accept" rule essential in a default-drop input chain?',
            options: [
              'It allows all new inbound connections',
              'It lets replies to connections the host started come back in',
              'It disables logging',
            ],
            answer: 1,
            why: 'Without it the host could send requests but drop every reply. Stateful tracking recognises return traffic for allowed flows.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Netfilter documentation', url: 'https://netfilter.org/documentation/', note: 'iptables and nftables references and HOWTOs.' },
              { label: 'Ubuntu UFW community help', url: 'https://help.ubuntu.com/community/UFW', note: 'ufw commands and examples.' },
            ],
          },
        ],
      },
      {
        id: 'nw-22-network-threats',
        title: 'N22. Common network threats and defences',
        mins: 27,
        icon: 'fire',
        blocks: [
          {
            t: 'p',
            v: 'Most network attacks abuse trust that the original protocols assumed: ARP believes anyone who answers, DNS believes whoever replies first, DHCP believes the first offer, and old protocols send passwords in plain text. This lesson explains each threat at a concept level so you can recognise it, detect it and close the gap. We do not cover how to run these attacks.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'fire', label: 'Threat models' },
              { icon: 'eye', label: 'Detection' },
              { icon: 'shield', label: 'Mitigation' },
              { icon: 'lock', label: 'Defence in depth' },
            ],
          },
          { t: 'visual', id: 'kill-chain', caption: 'Where network-level attacks fit in the wider attack chain: stopping any stage breaks the chain.' },
          { t: 'h', v: 'Threat overview table' },
          {
            t: 'table',
            head: ['Threat', 'Concept', 'Detection', 'Mitigation'],
            rows: [
              ['ARP spoofing', 'A host on the same LAN claims another IP, so frames get sent to it instead', 'Duplicate IP / changing MAC for the gateway; arpwatch alerts', 'Dynamic ARP Inspection, port security, static entries for gateways, encrypt traffic'],
              ['DNS poisoning / hijack', 'Forged or altered DNS answers send users to the wrong address', 'Answers differ between resolvers; unexpected record changes', 'DNSSEC validation, random source ports, registrar lock and MFA, monitor records'],
              ['MITM', 'An attacker sits between two parties to read or alter traffic', 'Certificate warnings, unexpected certificate issuers, odd latency', 'TLS everywhere, HSTS, certificate pinning where suitable, never click through warnings'],
              ['Rogue DHCP', 'A fake server hands out a malicious gateway or DNS', 'Two offers seen for one request; unexpected gateway in leases', 'DHCP snooping on switches, trusted ports only'],
              ['DDoS', 'Floods of traffic or requests exhaust bandwidth or resources', 'Sudden spikes in flows, SYN backlog, errors', 'Upstream scrubbing / CDN, rate limits, SYN cookies, capacity planning'],
              ['Port exposure', 'Services reachable from places they should not be', 'Regular external scans, ss review', 'Default deny, bind to localhost, VPN for admin access'],
              ['Credential sniffing', 'Passwords captured from plain protocols (FTP, Telnet, HTTP, SNMPv1/2)', 'Packet capture shows readable credentials; legacy ports open', 'Use SSH, SFTP, HTTPS, SNMPv3; disable legacy services'],
            ],
          },
          { t: 'h', v: 'ARP spoofing and rogue DHCP' },
          {
            t: 'p',
            v: 'Both attacks live on the local segment, which is why layer-2 controls matter. ARP has no authentication, so any host can announce that it owns an address. A rogue DHCP server wins by answering a client broadcast first and handing out its own gateway or DNS. Managed switches counter this with Dynamic ARP Inspection (validating ARP against the DHCP binding table) and DHCP snooping (only designated uplink ports may send server replies).',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# Defender view: look at the neighbour table on your own lab host
ip neigh show

# Does the gateway MAC ever change? Log it and compare.
ip neigh show 10.0.0.1 | tee -a /var/log/gw-mac.log

# Keep a record of IP-to-MAC pairs and alert on changes (Debian/Ubuntu)
sudo apt install arpwatch
sudo systemctl enable --now arpwatch`,
          },
          {
            t: 'term',
            title: 'arpwatch style alert in a lab',
            lines: [
              { k: 'out', v: 'Sep 30 10:14:02 arpwatch: new station 10.0.0.77 52:54:00:aa:bb:cc' },
              { k: 'ok', v: 'Sep 30 10:15:40 arpwatch: new station 10.0.0.15 52:54:00:11:22:33 (known lab VM)' },
              { k: 'warn', v: 'Sep 30 10:21:09 arpwatch: flip flop 10.0.0.1 52:54:00:de:ad:01 (was 52:54:00:00:00:01)' },
              { k: 'err', v: 'ALERT: gateway 10.0.0.1 changed MAC twice in 60s. Investigate switch port for 52:54:00:de:ad:01.' },
            ],
          },
          { t: 'h', v: 'DNS poisoning, hijack and MITM' },
          {
            t: 'p',
            v: 'Poisoning tricks a resolver into caching a false answer; hijacking changes the real records or the resolver setting (for example through a stolen registrar login or a compromised router). In both cases the victim reaches the wrong server. The crucial defence is that the wrong server cannot present a valid TLS certificate for your domain, so HTTPS with strict validation turns a silent redirect into a loud warning. DNSSEC adds signatures so resolvers can reject forged answers.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# Compare answers from two independent resolvers for your own domain
dig @1.1.1.1 example.test A +short
dig @9.9.9.9 example.test A +short

# Check whether the zone is DNSSEC-signed and validated (look for the ad flag)
dig example.test A +dnssec

# Inspect the certificate actually served (issuer, dates)
openssl s_client -connect example.test:443 -servername example.test </dev/null 2>/dev/null | openssl x509 -noout -issuer -dates`,
          },
          { t: 'h', v: 'DDoS, exposure and plain-text credentials' },
          {
            t: 'cards',
            v: [
              { icon: 'zap', title: 'DDoS', v: 'You cannot out-bandwidth a large flood alone. Plan: CDN or scrubbing provider, rate limiting, SYN cookies, cached static content, and a runbook that names who to call.' },
              { icon: 'server', title: 'Port exposure', v: 'Scan your own public address regularly from outside. Anything unexpected (databases, RDP, admin panels) should be closed or placed behind a VPN.' },
              { icon: 'eye', title: 'Credential sniffing', v: 'Search a capture of your own lab for ftp, telnet, http basic auth. If credentials are readable, replace the protocol and rotate those passwords.' },
              { icon: 'lock', title: 'Defence in depth', v: 'Assume one control fails: segmentation limits the blast radius, encryption limits what is learned, monitoring limits dwell time.' },
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Test detection only in an isolated lab you own. Generating spoofed traffic, floods or rogue servers on a shared or production network is disruptive and may be illegal. If you change switch or firewall settings remotely, keep a second management session open to avoid locking yourself out.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Baseline', v: 'Record your gateway IP and MAC with ip neigh show and save it in your lab notes.' },
              { title: 'Audit for plain text', v: 'Capture 5 minutes of your own lab traffic and apply the display filter ftp || telnet || http.authorization to find readable credentials.' },
              { title: 'Check DNS integrity', v: 'Compare dig answers for your domain across two resolvers and check the registrar account has MFA.' },
              { title: 'Write one mitigation', v: 'For each row in the threat table choose the single control you would add first in your own network.' },
            ],
          },
          {
            t: 'quiz',
            q: 'A user on hostile Wi-Fi is silently redirected to a fake site. What most reliably exposes this for an HTTPS site?',
            options: [
              'A faster DNS server',
              'The browser certificate validation failing',
              'Turning off the firewall',
            ],
            answer: 1,
            why: 'The fake server cannot present a valid certificate for your domain, so the browser warns. This is why users must never click through certificate errors.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/', note: 'Plain-language guides on DDoS, DNS security and MITM.' },
              { label: 'NIST CSRC', url: 'https://csrc.nist.gov/', note: 'Network security guidance and publications.' },
            ],
          },
        ],
      },
      {
        id: 'nw-23-monitoring-ids',
        title: 'N23. Monitoring and detection: flows, logs, IDS/IPS',
        mins: 26,
        icon: 'bell',
        blocks: [
          {
            t: 'p',
            v: 'Prevention will eventually fail, so you need to notice when it does. Network monitoring gives you three kinds of evidence at different cost: flow data says who talked to whom and how much, logs say what services decided, and IDS/IPS engines inspect the packets themselves. The skill is knowing what normal looks like so abnormal stands out.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'eye', label: 'Flow data' },
              { icon: 'database', label: 'Logs' },
              { icon: 'shield', label: 'Suricata' },
              { icon: 'search', label: 'Zeek' },
              { icon: 'bell', label: 'Alerting' },
            ],
          },
          { t: 'visual', id: 'hunter-loop', caption: 'Monitoring is a loop: baseline, detect, investigate, tune, repeat.' },
          { t: 'h', v: 'Three layers of evidence' },
          {
            t: 'table',
            head: ['Source', 'What it shows', 'Cost', 'Good for'],
            rows: [
              ['Flow records (NetFlow / IPFIX)', 'Source, destination, ports, bytes, duration. No payload', 'Low', 'Spotting scans, exfiltration volume, new talkers'],
              ['Logs (firewall, DNS, auth, web)', 'Decisions and events in text', 'Low to medium', 'Audit trails, failed logins, blocked traffic'],
              ['Full packet capture', 'Everything, including payloads', 'High storage', 'Deep investigation after an alert'],
              ['IDS / IPS alerts', 'Rule or behaviour matches on live traffic', 'Medium CPU', 'Known bad patterns and policy violations'],
            ],
          },
          { t: 'h', v: 'IDS vs IPS, Suricata and Zeek' },
          {
            t: 'list',
            v: [
              'IDS detects and alerts. IPS sits inline and can also drop traffic, which is powerful but a bad rule can block legitimate users, so start in alert-only mode.',
              'Suricata is a rule-based engine (signatures plus protocol parsing) that writes alerts and structured eve.json logs.',
              'Zeek is a network analysis framework: rather than alerting on signatures first, it produces rich logs (conn, dns, http, ssl) that analysts query and script against.',
              'They complement each other: Suricata for known patterns, Zeek for context and hunting.',
            ],
          },
          { t: 'h', v: 'Reading a simple Suricata alert' },
          {
            t: 'code',
            lang: 'json',
            v: `{
  "timestamp": "2026-09-30T10:31:55.120+0000",
  "event_type": "alert",
  "src_ip": "10.0.0.15",
  "src_port": 49822,
  "dest_ip": "203.0.113.50",
  "dest_port": 80,
  "proto": "TCP",
  "alert": {
    "action": "allowed",
    "gid": 1,
    "signature_id": 1000001,
    "rev": 1,
    "signature": "LAB Plain-text password in HTTP POST",
    "category": "Policy Violation",
    "severity": 2
  }
}`,
          },
          {
            t: 'p',
            v: 'Read it in this order: who (src_ip to dest_ip), what (signature and category), how bad (severity, where 1 is highest), and what happened (action allowed means the packet was not blocked). Then pivot: look up the same src_ip in DNS and flow logs to see what else it did around that time.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# A tiny local rule for YOUR lab: alert on HTTP POST containing "password="
alert http $HOME_NET any -> any any (msg:"LAB Plain-text password in HTTP POST"; flow:established,to_server; http.method; content:"POST"; http.request_body; content:"password="; classtype:policy-violation; sid:1000001; rev:1;)

# Validate config and rules, then run against a saved capture (safe to replay)
sudo suricata -T -c /etc/suricata/suricata.yaml
sudo suricata -r lab.pcap -c /etc/suricata/suricata.yaml -l /tmp/suri-out

# Look at alerts
jq 'select(.event_type=="alert") | {src_ip,dest_ip,signature: .alert.signature}' /tmp/suri-out/eve.json`,
          },
          {
            t: 'term',
            title: 'Replaying a lab capture through Suricata',
            lines: [
              { k: 'cmd', v: 'sudo suricata -r lab.pcap -c /etc/suricata/suricata.yaml -l /tmp/suri-out' },
              { k: 'out', v: 'Info: pcap: read 18422 packets, 14 MB' },
              { k: 'ok', v: 'Info: rules loaded: 41250 (0 failed)' },
              { k: 'warn', v: 'Alert: [1:1000001:1] LAB Plain-text password in HTTP POST {TCP} 10.0.0.15:49822 -> 203.0.113.50:80' },
              { k: 'warn', v: 'Alert: [1:2010935:3] Suspicious outbound SSH on non-standard port {TCP} 10.0.0.44 -> 198.51.100.7:2222' },
              { k: 'ok', v: 'Info: 2 alerts, 0 dropped packets' },
            ],
          },
          { t: 'h', v: 'Baselines and alerting' },
          {
            t: 'cards',
            v: [
              { icon: 'database', title: 'Baseline', v: 'Record normal: hosts that exist, usual ports, typical daily bytes and DNS volume. Deviation is only meaningful against a baseline.' },
              { icon: 'bell', title: 'Alert on symptoms', v: 'Good alerts are actionable: new outbound port, gateway MAC change, a spike of failed SSH logins, a sudden large upload to one address.' },
              { icon: 'repeat', title: 'Tune', v: 'Noisy rules get ignored. Suppress known-good sources and review rules monthly so real alerts stay visible.' },
              { icon: 'file', title: 'Retain', v: 'Keep logs long enough to investigate slow incidents and send them off-host so an intruder cannot erase them.' },
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Monitoring has legal and privacy implications: only inspect networks you own or are authorised to monitor, tell users, and limit who can read captures and logs. If you turn an IDS into inline IPS mode, keep a second management session and a bypass path so a bad rule cannot lock you out or cut off the network.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Install Suricata in the lab', v: 'Install it on a lab VM, run the config test, and update rules.' },
              { title: 'Replay a capture', v: 'Use the lab.pcap from N17 and run Suricata in read mode. Examine eve.json.' },
              { title: 'Write a policy rule', v: 'Adapt the sample rule to match something harmless in your lab, such as a specific internal URL.' },
              { title: 'Define an alert', v: 'Decide one flow-based alert you would want (for example a host sending 10x its normal outbound bytes) and describe how you would measure the baseline.' },
            ],
          },
          {
            t: 'quiz',
            q: 'You deploy a new IPS rule. What is the safest first step?',
            options: [
              'Enable blocking immediately to stop attacks sooner',
              'Run it in alert-only mode and review false positives',
              'Delete the other rules to reduce noise',
            ],
            answer: 1,
            why: 'Alert-only testing reveals false positives before blocking can interrupt legitimate traffic.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Suricata documentation', url: 'https://suricata.io/documentation/', note: 'Rule syntax, eve.json format and deployment modes.' },
              { label: 'Zeek documentation', url: 'https://docs.zeek.org/', note: 'Log formats and scripting guides.' },
            ],
          },
        ],
      },
      {
        id: 'nw-24-capstone',
        title: 'N24. Capstone: design a small secure network',
        mins: 35,
        icon: 'award',
        blocks: [
          {
            t: 'p',
            v: 'You now have the pieces: addressing, protocols, tools, threats and defences. The capstone asks you to combine them into a documented design for a small network, either a home lab or a five-person office. A good design fits on a few pages and answers four questions: what exists, how is it separated, what is allowed, and how will we know if something goes wrong.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'map', label: 'Address plan' },
              { icon: 'layers', label: 'Segments' },
              { icon: 'shield', label: 'Rules' },
              { icon: 'eye', label: 'Monitoring' },
              { icon: 'award', label: 'Final quiz' },
            ],
          },
          { t: 'img', id: 'net:osi-tcpip', caption: 'Use the layers as a checklist: at each layer, what could go wrong and what control covers it?' },
          { t: 'h', v: 'Step 1: the address plan' },
          {
            t: 'p',
            v: 'Choose one private block (here 10.0.0.0/16 for growth) and carve a /24 per purpose. Leave gaps so you can add segments without renumbering. Write down the gateway, DHCP range and static range for each.',
          },
          { t: 'img', id: 'net:cidr-cheatsheet', caption: 'Keep the CIDR cheat sheet handy while you carve subnets.' },
          {
            t: 'table',
            head: ['Segment', 'VLAN', 'Subnet', 'Gateway', 'DHCP', 'Purpose'],
            rows: [
              ['Management', '10', '10.0.10.0/24', '10.0.10.1', 'static only', 'Switches, AP, firewall admin, jump host'],
              ['Staff', '20', '10.0.20.0/24', '10.0.20.1', '.100-.200', 'Trusted laptops and phones'],
              ['Servers', '30', '10.0.30.0/24', '10.0.30.1', 'static only', 'File, internal apps, DNS resolver'],
              ['DMZ', '40', '10.0.40.0/24', '10.0.40.1', 'static only', 'Public web server'],
              ['IoT / cameras', '50', '10.0.50.0/24', '10.0.50.1', '.100-.200', 'Untrusted devices, internet only'],
              ['Guest', '60', '10.0.60.0/24', '10.0.60.1', '.100-.200', 'Visitors, internet only'],
            ],
          },
          { t: 'h', v: 'Step 2: zones and rules' },
          { t: 'visual', id: 'firewall-zones', caption: 'Translate your segments into zones and draw which arrows are allowed.' },
          {
            t: 'table',
            head: ['From', 'To', 'Allow', 'Reason'],
            rows: [
              ['Any internal', 'Internet', 'DNS (to internal resolver), 80/443, NTP', 'Normal browsing; everything else denied by default'],
              ['Staff', 'Servers', 'Only required ports (445, 443)', 'Least privilege'],
              ['Management', 'All segments', 'SSH 22, HTTPS 443', 'Admin only, from the jump host'],
              ['Internet', 'DMZ', '80/443 to web server only', 'Public service'],
              ['DMZ', 'Servers', 'Specific DB port from web server only', 'Needed back end; nothing else'],
              ['IoT, Guest', 'Internal segments', 'Deny', 'Untrusted; internet access only'],
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# nftables sketch for the forward chain on the router/firewall (policy drop)
table inet fw {
  chain forward {
    type filter hook forward priority 0; policy drop;
    ct state established,related accept
    ct state invalid drop

    # staff to servers: file share + internal HTTPS only
    iifname "vlan20" oifname "vlan30" tcp dport { 443, 445 } accept
    # management to everything: ssh and https
    iifname "vlan10" tcp dport { 22, 443 } accept
    # internet to DMZ web server
    iifname "wan" oifname "vlan40" ip daddr 10.0.40.10 tcp dport { 80, 443 } accept
    # DMZ web server to database
    iifname "vlan40" oifname "vlan30" ip saddr 10.0.40.10 ip daddr 10.0.30.20 tcp dport 5432 accept
    # staff, IoT, guest out to internet (IoT/guest never to internal)
    iifname { "vlan20", "vlan50", "vlan60" } oifname "wan" accept
    log prefix "fw-drop " limit rate 5/second
  }
}`,
          },
          { t: 'h', v: 'Step 3: DNS, DHCP and monitoring' },
          {
            t: 'list',
            v: [
              'DNS: one internal resolver on the Servers segment with validation on; clients may only query it (block outbound port 53 from other hosts) so logs see every lookup.',
              'DHCP: served by the firewall or one server; enable DHCP snooping on switches; reserve addresses for printers and servers.',
              'Time and logs: NTP from the firewall; send firewall, DNS and auth logs to one off-host collector.',
              'Monitoring: flow export from the firewall, Suricata on a mirror port of the WAN link, alerts for new MACs, gateway changes and unusual outbound ports.',
              'Hygiene: WPA3 or WPA2-AES with separate SSIDs per VLAN, admin access only via VPN or the management VLAN, MFA, scheduled patching and a tested backup.',
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'When you implement any of this on real equipment, keep a second management session open, apply firewall or VLAN changes with a timed rollback, and verify from a fresh connection before closing your original one. Build and test in a virtual lab you own; scan only your own address space.',
          },
          { t: 'h', v: 'Trace-reading challenge' },
          {
            t: 'p',
            v: 'The capture below was taken on the Staff segment during a lab exercise. Read it before scrolling to the answers: what happened, what is healthy, and what should concern the defender?',
          },
          {
            t: 'term',
            title: 'lab.pcap (10.0.20.15 is a staff laptop)',
            lines: [
              { k: 'out', v: '1  10.0.20.15 > 10.0.30.53 DNS  A? intranet.lab.local' },
              { k: 'out', v: '2  10.0.30.53 > 10.0.20.15 DNS  A 10.0.30.20' },
              { k: 'ok', v: '3  10.0.20.15:51230 > 10.0.30.20:443 [SYN]  4  [SYN,ACK]  5  [ACK]  6  TLS ClientHello' },
              { k: 'out', v: '7  10.0.20.15 > 203.0.113.99:21 [SYN]  8  [SYN,ACK]' },
              { k: 'warn', v: '9  FTP  USER backup   10  PASS s3cret!  (readable in plain text)' },
              { k: 'err', v: '11 10.0.20.15 > 10.0.60.4:445 [SYN]  12  (no reply)  13  [SYN] retransmit' },
              { k: 'warn', v: '14 ARP  who-has 10.0.20.1 tell 10.0.20.15  15  ARP reply 10.0.20.1 is-at 52:54:00:ab:cd:ef  16  ARP reply 10.0.20.1 is-at 52:54:00:de:ad:01' },
            ],
          },
          {
            t: 'steps',
            v: [
              { title: 'Packets 1-6: healthy', v: 'Internal DNS lookup, then a clean handshake and TLS to the internal app. Exactly what policy allows.' },
              { title: 'Packets 7-10: credential exposure', v: 'FTP carries the username and password in plain text. Fix: replace with SFTP, rotate that password, block outbound 21.' },
              { title: 'Packets 11-13: policy in action', v: 'A SYN from Staff to the Guest segment gets no answer and is retransmitted. The firewall default deny is working (filtered behaviour, not a closed port).' },
              { title: 'Packets 14-16: possible ARP conflict', v: 'Two different MACs claim the gateway. Investigate the second MAC, check switch port and enable Dynamic ARP Inspection.' },
            ],
          },
          { t: 'h', v: 'Deliverable checklist' },
          {
            t: 'list',
            v: [
              'A one-page diagram showing segments, the firewall and where monitoring sits.',
              'The address table, rule table and a commented rule file.',
              'A short runbook: how to add a device, how to revoke access, who to call during an outage.',
              'A baseline scan and a monthly review date in your calendar.',
            ],
          },
          { t: 'h', v: 'Final self-test' },
          {
            t: 'quiz',
            q: 'Which is the best first default for a firewall policy between segments?',
            options: ['Allow everything and block known bad', 'Deny everything and allow documented needs', 'Allow only outbound but never log'],
            answer: 1,
            why: 'Default deny forces every permitted flow to be justified and documented.',
          },
          {
            t: 'quiz',
            q: 'Your capture shows SYN, SYN/ACK, ACK. What does that tell you?',
            options: ['The TCP connection was established', 'The server refused the port', 'DNS failed'],
            answer: 0,
            why: 'The three-way handshake completing means the port is open and the connection is established.',
          },
          {
            t: 'quiz',
            q: 'A guest device must reach the internet but never the printer VLAN. What achieves this?',
            options: ['A longer Wi-Fi password', 'A separate VLAN with firewall rules denying guest to internal', 'Hiding the SSID'],
            answer: 1,
            why: 'Isolation requires both segmentation and an enforced deny rule between segments.',
          },
          {
            t: 'quiz',
            q: 'Which log source best shows how much data a host sent to an external IP, cheaply and over a long period?',
            options: ['Flow records', 'Full packet capture', 'Browser history'],
            answer: 0,
            why: 'Flow data records volumes and endpoints at low storage cost, ideal for spotting exfiltration trends.',
          },
          {
            t: 'quiz',
            q: 'Before applying new firewall rules to a remote server you should:',
            options: [
              'Apply them and hope SSH still works',
              'Keep a second session open and have a timed rollback',
              'Disable logging to save time',
            ],
            answer: 1,
            why: 'A second session and rollback protect you from locking yourself out.',
          },
          {
            t: 'sources',
            v: [
              { label: 'NIST CSRC', url: 'https://csrc.nist.gov/', note: 'Network security and zero trust architecture publications.' },
              { label: 'Netfilter documentation', url: 'https://netfilter.org/documentation/', note: 'nftables reference for the rule sketches.' },
            ],
          },
        ],
      },
    ],
  },
]
