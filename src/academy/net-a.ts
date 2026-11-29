import type { Chapter } from './types'

const RFC = { label: 'RFC Editor', url: 'https://www.rfc-editor.org/', note: 'Public home of the RFC standards series.' }
const IETF = { label: 'IETF Datatracker', url: 'https://datatracker.ietf.org/', note: 'Track the working groups and drafts behind internet protocols.' }
const IANA = { label: 'IANA', url: 'https://www.iana.org/', note: 'Registries for IP space, ports, protocols and the DNS root.' }
const CF = { label: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/', note: 'Plain-language explainers on networking and DNS.' }
const MAN = { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'Reference for ip, ss, ping and friends.' }
const WS = { label: 'Wireshark wiki', url: 'https://wiki.wireshark.org/', note: 'Packet-capture samples and protocol pages.' }
const NAG = { label: 'TLDP Network Administrators Guide', url: 'https://tldp.org/LDP/nag2/index.html', note: 'Classic guide to Linux networking.' }

export const netA: Chapter[] = [
  {
    title: '01 · How networks work',
    lessons: [
      {
        id: 'nw-01-what-is-network',
        title: 'N01. Networks and the internet',
        mins: 14,
        icon: 'globe',
        blocks: [
          { t: 'p', v: 'A network is just two or more devices that can exchange data. Your phone talking to your router is a network. So is the planet-wide mesh of cables, routers and data centres we call the internet. Everything in cybersecurity, from phishing to packet sniffing, happens on top of these ideas, so we start here.' },
          { t: 'badges', v: [{ icon: 'network', label: 'LAN vs WAN' }, { icon: 'layers', label: 'Packets' }, { icon: 'globe', label: 'ISPs' }, { icon: 'server', label: 'Who runs what' }] },
          { t: 'img', id: 'net:osi-tcpip', caption: 'A first look at the layered picture of networking. We unpack it in N02.' },
          { t: 'h', v: 'LAN, WAN and everything between' },
          { t: 'p', v: 'A Local Area Network (LAN) covers a small, usually private space: a home, an office floor, a lab. A Wide Area Network (WAN) links LANs across cities or countries, typically using links leased from carriers. The internet is the largest WAN: a network of networks, each independently operated, agreeing to exchange traffic using the same protocols.' },
          { t: 'table', head: ['Term', 'Scope', 'Typical owner', 'Example'], rows: [
            ['PAN', 'Metres', 'You', 'Bluetooth earbuds to phone'],
            ['LAN', 'Building or campus', 'You or your company', 'Home Wi-Fi, office Ethernet'],
            ['MAN', 'City', 'Carrier or municipality', 'City fibre ring'],
            ['WAN', 'Countries and continents', 'Carriers and ISPs', 'Company sites joined by MPLS or VPN'],
            ['Internet', 'Global', 'Nobody, and everybody', 'Everything reachable by public IP'],
          ] },
          { t: 'h', v: 'Packet switching vs circuit switching' },
          { t: 'p', v: 'Old telephone networks used circuit switching: a dedicated path was reserved for the whole call, even during silence. The internet uses packet switching. Data is chopped into small packets, each labelled with source and destination, and each routed independently. Links are shared, so the network is cheap and resilient: if a path fails, packets take another. The price is that packets can arrive late, out of order or not at all, which is why protocols like TCP exist.' },
          { t: 'visual', id: 'net-stack', caption: 'Data travelling down the stack on one host and back up on another.' },
          { t: 'h', v: 'Who runs what' },
          { t: 'cards', v: [
            { icon: 'cpu', title: 'You', v: 'Your devices, your switch, your Wi-Fi. You control the LAN.' },
            { icon: 'globe', title: 'ISP', v: 'Sells you access. Tier 3 ISPs buy transit from larger carriers; Tier 1 carriers peer with each other for free.' },
            { icon: 'server', title: 'IXPs', v: 'Internet exchange points: buildings where many networks meet and swap traffic directly (peering).' },
            { icon: 'database', title: 'IANA and RIRs', v: 'IANA coordinates IP space and the DNS root; five regional registries (ARIN, RIPE, APNIC, LACNIC, AFRINIC) hand out blocks.' },
          ] },
          { t: 'p', v: 'Each independently run network has an Autonomous System Number (ASN). Routers between ASNs use BGP to announce which IP blocks they can reach. BGP is built on trust between operators, which is why route leaks and hijacks occasionally take big sites offline.' },
          { t: 'code', lang: 'bash', v: `# Show your interfaces and addresses
ip a
# Show your default gateway (the door out of your LAN)
ip route show default
# Reachability and round-trip time to a documentation-safe lab host
ping -c 4 lab.local
# Path taken by your packets (your own network or an authorised target)
traceroute -n example.test` },
          { t: 'term', title: 'ping to a lab host', lines: [
            { k: 'cmd', v: 'ping -c 4 lab.local' },
            { k: 'out', v: 'PING lab.local (10.0.0.20) 56(84) bytes of data.' },
            { k: 'ok', v: '64 bytes from 10.0.0.20: icmp_seq=1 ttl=64 time=0.42 ms' },
            { k: 'ok', v: '64 bytes from 10.0.0.20: icmp_seq=2 ttl=64 time=0.39 ms' },
            { k: 'warn', v: 'Request timeout for icmp_seq 3' },
            { k: 'ok', v: '64 bytes from 10.0.0.20: icmp_seq=4 ttl=64 time=0.40 ms' },
            { k: 'out', v: '4 packets transmitted, 3 received, 25% packet loss' },
            { k: 'out', v: 'rtt min/avg/max = 0.39/0.40/0.42 ms' },
          ] },
          { t: 'note', kind: 'info', v: 'A TTL of 64 suggests a Linux or macOS host, 128 suggests Windows. It decreases by one per router, so the value you see is slightly lower than the starting one.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Find your addresses', v: 'Run ip a (or ipconfig on Windows). Note your LAN address and which interface is up.' },
            { title: 'Find your gateway', v: 'Run ip route show default. That is your router, the exit from your LAN.' },
            { title: 'Count the hops', v: 'Run traceroute -n 1.1.1.1 on your own machine and count how many networks you cross.' },
          ] },
          { t: 'quiz', q: 'Why does the internet use packet switching rather than circuits?', options: ['It guarantees in-order delivery', 'Links are shared efficiently and traffic can route around failures', 'It is encrypted by default', 'It needs no addressing'], answer: 1, why: 'Packet switching shares capacity and lets each packet take any working path. Ordering and reliability are added by higher protocols.' },
          { t: 'sources', v: [CF, IANA] },
        ],
      },
      {
        id: 'nw-02-models',
        title: 'N02. OSI and TCP/IP models',
        mins: 16,
        icon: 'layers',
        blocks: [
          { t: 'p', v: 'Networking is too big to reason about all at once, so we split it into layers. Each layer does one job and relies only on the layer below. Two models dominate: the seven-layer OSI model, used for teaching and troubleshooting talk, and the four-layer TCP/IP model that the internet actually runs.' },
          { t: 'badges', v: [{ icon: 'layers', label: 'OSI 7 layers' }, { icon: 'network', label: 'TCP/IP 4 layers' }, { icon: 'file', label: 'Encapsulation' }, { icon: 'search', label: 'PDUs' }] },
          { t: 'img', id: 'net:osi-tcpip', caption: 'OSI and TCP/IP side by side.' },
          { t: 'table', head: ['#', 'OSI layer', 'PDU', 'Job', 'Examples'], rows: [
            ['7', 'Application', 'Data', 'Services the user or app talks to', 'HTTP, DNS, SMTP, SSH'],
            ['6', 'Presentation', 'Data', 'Encoding, compression, encryption', 'TLS, JPEG, UTF-8'],
            ['5', 'Session', 'Data', 'Start, manage, end dialogues', 'RPC, NetBIOS sessions'],
            ['4', 'Transport', 'Segment / datagram', 'Process-to-process delivery, ports', 'TCP, UDP'],
            ['3', 'Network', 'Packet', 'Logical addressing and routing', 'IP, ICMP'],
            ['2', 'Data link', 'Frame', 'Hop-to-hop delivery on one link', 'Ethernet, Wi-Fi, ARP'],
            ['1', 'Physical', 'Bits', 'Signals on copper, fibre, radio', 'Cables, RJ45, 802.11 radio'],
          ] },
          { t: 'p', v: 'The TCP/IP model folds OSI layers 5 to 7 into one Application layer and layers 1 and 2 into Link. You get Application, Transport, Internet, Link. In practice people mix the vocabularies: "a layer 2 switch", "a layer 7 firewall", "a layer 3 problem".' },
          { t: 'h', v: 'Encapsulation' },
          { t: 'p', v: 'When you send data, each layer wraps what it received from above with its own header (and the link layer adds a trailer too). This is encapsulation. The receiver peels the wrappers off in reverse order, called decapsulation. A web request becomes HTTP data, then a TCP segment, then an IP packet, then an Ethernet frame, then bits.' },
          { t: 'img', id: 'net:encapsulation', caption: 'Headers added on the way down, removed on the way up.' },
          { t: 'visual', id: 'net-stack', caption: 'Follow one request down the sender stack and up the receiver stack.' },
          { t: 'code', lang: 'bash', v: `# Capture a few packets on your own machine and watch the layers
sudo tcpdump -i any -c 5 -n -e 'tcp port 443'
# -e prints the link-layer (Ethernet) header
# -n skips name lookups so you see raw IPs and ports

# Verbose decode of one ICMP packet (layers 2-3)
sudo tcpdump -i any -c 1 -vv icmp` },
          { t: 'term', title: 'tcpdump showing several layers', lines: [
            { k: 'cmd', v: "sudo tcpdump -i eth0 -c 2 -n -e 'tcp port 80'" },
            { k: 'out', v: 'listening on eth0, link-type EN10MB (Ethernet)' },
            { k: 'ok', v: '10:02:11 aa:bb:cc:00:00:01 > aa:bb:cc:00:00:99, ethertype IPv4, length 74:' },
            { k: 'ok', v: '  10.0.0.5.51514 > 10.0.0.20.80: Flags [S], seq 3021, win 64240' },
            { k: 'ok', v: '10:02:11 aa:bb:cc:00:00:99 > aa:bb:cc:00:00:01, ethertype IPv4, length 74:' },
            { k: 'ok', v: '  10.0.0.20.80 > 10.0.0.5.51514: Flags [S.], seq 88, ack 3022' },
            { k: 'out', v: '2 packets captured' },
          ] },
          { t: 'cards', v: [
            { icon: 'file', title: 'Frame (L2)', v: 'Source and destination MAC, type field, CRC trailer. Only lives on one link.' },
            { icon: 'map', title: 'Packet (L3)', v: 'Source and destination IP, TTL, protocol number. Survives end to end.' },
            { icon: 'repeat', title: 'Segment (L4)', v: 'Ports, sequence numbers, flags, window. TCP segments; UDP has datagrams.' },
          ] },
          { t: 'note', kind: 'tip', v: 'Troubleshoot bottom-up: cable and link light (L1), can you ARP (L2), can you ping the gateway (L3), does the port answer (L4), does the app behave (L7). Most faults are found in the first three steps.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Capture', v: 'On your own machine run sudo tcpdump -i any -c 10 -n while loading a page.' },
            { title: 'Label', v: 'Take three lines and write which layer each field belongs to: MAC, IP, port, flags.' },
            { title: 'Compare', v: 'Open the capture in Wireshark later and see the same layers as a tree.' },
          ] },
          { t: 'quiz', q: 'At which layer do TCP ports live, and what is that layer\'s PDU called?', options: ['Network, packet', 'Transport, segment', 'Data link, frame', 'Application, data'], answer: 1, why: 'Ports are a Transport layer (L4) concept and TCP data units are called segments.' },
          { t: 'sources', v: [RFC, WS] },
        ],
      },
      {
        id: 'nw-03-ip-addresses',
        title: 'N03. IP addresses',
        mins: 16,
        icon: 'map',
        blocks: [
          { t: 'p', v: 'An IP address is the logical address of an interface on a network, like a postal address for packets. It has two parts: a network portion identifying the street and a host portion identifying the house. Understanding how it is built is the foundation for subnetting, firewalls and scanning.' },
          { t: 'badges', v: [{ icon: 'map', label: 'IPv4' }, { icon: 'lock', label: 'Private ranges' }, { icon: 'zap', label: 'Loopback' }, { icon: 'globe', label: 'IPv6' }] },
          { t: 'img', id: 'net:ipv4-header', caption: 'The IPv4 header: version, TTL, protocol, source and destination addresses.' },
          { t: 'h', v: 'IPv4 structure' },
          { t: 'p', v: 'IPv4 addresses are 32 bits, written as four decimal octets: 192.0.2.10. Each octet is 8 bits (0 to 255). That gives about 4.3 billion addresses, which ran out at the registry level years ago, hence NAT (N08) and IPv6.' },
          { t: 'code', lang: 'bash', v: `# Convert 192.0.2.10 to binary by hand or with bc
echo "obase=2; 192" | bc     # 11000000
echo "obase=2; 0"   | bc     # 0
echo "obase=2; 2"   | bc     # 10
echo "obase=2; 10"  | bc     # 1010
# So 192.0.2.10 = 11000000.00000000.00000010.00001010

# Your own addresses (IPv4 only, brief)
ip -4 -br a` },
          { t: 'h', v: 'Special ranges you must recognise' },
          { t: 'table', head: ['Range', 'Purpose', 'Routable on internet?'], rows: [
            ['10.0.0.0/8', 'Private (RFC 1918)', 'No'],
            ['172.16.0.0/12', 'Private (172.16 to 172.31)', 'No'],
            ['192.168.0.0/16', 'Private, typical home LAN', 'No'],
            ['127.0.0.0/8', 'Loopback (localhost, 127.0.0.1)', 'Never leaves host'],
            ['169.254.0.0/16', 'Link-local (APIPA), self-assigned when DHCP fails', 'No'],
            ['100.64.0.0/10', 'Carrier-grade NAT shared space', 'No'],
            ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Documentation only (RFC 5737)', 'No'],
            ['224.0.0.0/4', 'Multicast', 'Special'],
          ] },
          { t: 'note', kind: 'info', v: 'Seeing 169.254.x.x on your machine means it asked for an address via DHCP and nobody answered. That is a DHCP or cable problem, not an internet problem.' },
          { t: 'h', v: 'IPv6 basics' },
          { t: 'p', v: 'IPv6 addresses are 128 bits, written as eight groups of four hex digits. Leading zeros in a group can be dropped, and one run of all-zero groups can be replaced with ::, once only. So 2001:0db8:0000:0000:0000:0000:0000:0001 becomes 2001:db8::1. The 2001:db8::/32 block is reserved for documentation.' },
          { t: 'table', head: ['Type', 'Prefix', 'Meaning'], rows: [
            ['Loopback', '::1', 'Same as 127.0.0.1'],
            ['Link-local', 'fe80::/10', 'Valid on one link only, auto-configured on every interface'],
            ['Unique local', 'fc00::/7', 'Private addressing, like RFC 1918'],
            ['Global unicast', '2000::/3', 'Public, routable'],
            ['Multicast', 'ff00::/8', 'One-to-many, replaces broadcast'],
          ] },
          { t: 'term', title: 'ip a on a dual-stack lab VM', lines: [
            { k: 'cmd', v: 'ip -br a' },
            { k: 'out', v: 'lo      UNKNOWN  127.0.0.1/8 ::1/128' },
            { k: 'ok', v: 'eth0    UP       10.0.0.5/24 fd00:10::5/64 fe80::a8bb:ccff:fe00:1/64' },
            { k: 'warn', v: 'wlan0   DOWN' },
            { k: 'cmd', v: 'ping -6 -c 1 ::1' },
            { k: 'ok', v: '64 bytes from ::1: icmp_seq=1 ttl=64 time=0.05 ms' },
            { k: 'cmd', v: 'ping -c 1 169.254.1.1' },
            { k: 'err', v: 'ping: connect: Network is unreachable' },
          ] },
          { t: 'cards', v: [
            { icon: 'shield', title: 'Why it matters for defence', v: 'Private ranges should never appear as sources from the internet side. Dropping them at the edge (bogon filtering) blocks simple spoofing.' },
            { icon: 'search', title: 'Why it matters for recon', v: 'Knowing 169.254 or 100.64 addresses hints at misconfigured DHCP or a CGNAT ISP.' },
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'List addresses', v: 'Run ip -br a. Classify each address: loopback, private, link-local, global.' },
            { title: 'Ping yourself', v: 'Run ping -c 2 127.0.0.1 and ping -6 -c 2 ::1 to see loopback work with no network at all.' },
            { title: 'Shorten IPv6', v: 'Write 2001:0db8:0000:0000:0000:ff00:0042:8329 in shortest form. Answer: 2001:db8::ff00:42:8329.' },
          ] },
          { t: 'quiz', q: 'Which address is NOT routable on the public internet?', options: ['8.8.8.8', '172.20.4.9', '1.1.1.1', '2001:4860::1'], answer: 1, why: '172.16.0.0/12 covers 172.16.0.0 to 172.31.255.255, so 172.20.4.9 is private (RFC 1918). The others are public unicast addresses.' },
          { t: 'sources', v: [IANA, RFC] },
        ],
      },
      {
        id: 'nw-04-subnetting',
        title: 'N04. Subnet masks, CIDR and subnetting',
        mins: 22,
        icon: 'puzzle',
        blocks: [
          { t: 'p', v: 'Subnetting is how you carve one address block into smaller networks. It feels like maths, but it is one idea: the mask tells you where the network part ends and the host part begins. Learn the pattern and you can do it in your head.' },
          { t: 'badges', v: [{ icon: 'puzzle', label: 'Masks' }, { icon: 'network', label: 'CIDR' }, { icon: 'target', label: 'Host counts' }, { icon: 'layers', label: 'VLSM' }, { icon: 'check', label: 'Practice' }] },
          { t: 'img', id: 'net:cidr-cheatsheet', caption: 'CIDR cheat sheet: prefix length, mask and host counts.' },
          { t: 'h', v: 'Masks and prefix length' },
          { t: 'p', v: 'A subnet mask is 32 bits: ones for the network part, zeros for the host part. 255.255.255.0 is 24 ones then 8 zeros, written /24 in CIDR (Classless Inter-Domain Routing) notation. Bitwise AND of an address with the mask gives the network address. Hosts in the same subnet talk directly; anything else goes via the gateway.' },
          { t: 'visual', id: 'subnet-split', caption: 'A block splitting into smaller subnets as the prefix grows.' },
          { t: 'h', v: 'The formulas' },
          { t: 'list', v: [
            'Host bits = 32 minus prefix length.',
            'Addresses in subnet = 2^(host bits).',
            'Usable hosts = 2^(host bits) minus 2 (network address and broadcast address).',
            'Block size (in the interesting octet) = 256 minus the mask value in that octet.',
            'Network address = highest multiple of block size at or below the host address. Broadcast = next network minus 1.',
          ] },
          { t: 'h', v: 'Worked example: /24' },
          { t: 'p', v: '192.0.2.77/24. Mask 255.255.255.0. Host bits 8, so 256 addresses, 254 usable. Network 192.0.2.0, broadcast 192.0.2.255, usable range 192.0.2.1 to 192.0.2.254.' },
          { t: 'h', v: 'Worked example: /26' },
          { t: 'p', v: '198.51.100.130/26. Mask 255.255.255.192 (192 = 11000000). Host bits 6, so 64 addresses, 62 usable. Block size 256-192 = 64. Subnets start at .0, .64, .128, .192. 130 falls in the block starting at .128, so network 198.51.100.128, broadcast 198.51.100.191, usable .129 to .190.' },
          { t: 'h', v: 'Worked example: /30' },
          { t: 'p', v: '203.0.113.5/30. Mask 255.255.255.252. Host bits 2, so 4 addresses, 2 usable. Block size 4. 5 falls in the block .4 to .7: network .4, broadcast .7, usable .5 and .6. The /30 is the classic point-to-point link between two routers.' },
          { t: 'code', lang: 'bash', v: `# ipcalc does the maths for you (apt install ipcalc)
ipcalc 198.51.100.130/26
# Python alternative, no install needed
python3 -c "import ipaddress as i; n=i.ip_network('198.51.100.130/26', strict=False); print(n, n.netmask, n.broadcast_address, n.num_addresses-2)"
# Split a /24 into four /26 subnets
python3 -c "import ipaddress as i; [print(s) for s in i.ip_network('192.0.2.0/24').subnets(new_prefix=26)]"` },
          { t: 'term', title: 'ipcalc result', lines: [
            { k: 'cmd', v: 'ipcalc 198.51.100.130/26' },
            { k: 'out', v: 'Address:   198.51.100.130   11000110.00110011.01100100.10 000010' },
            { k: 'out', v: 'Netmask:   255.255.255.192 = 26' },
            { k: 'ok', v: 'Network:   198.51.100.128/26' },
            { k: 'ok', v: 'HostMin:   198.51.100.129' },
            { k: 'ok', v: 'HostMax:   198.51.100.190' },
            { k: 'ok', v: 'Broadcast: 198.51.100.191' },
            { k: 'out', v: 'Hosts/Net: 62' },
          ] },
          { t: 'h', v: 'VLSM: right-sizing subnets' },
          { t: 'p', v: 'Variable Length Subnet Masking means different subnets in one design get different sizes. Rule: allocate the largest need first, then fit smaller ones after it, never overlapping. Example, carve 10.10.0.0/24 for: Staff 100 hosts, Servers 50, Guest 25, Router link 2.' },
          { t: 'table', head: ['Subnet', 'Need', 'Prefix', 'Network', 'Usable range', 'Broadcast'], rows: [
            ['Staff', '100', '/25 (126 hosts)', '10.10.0.0', '.1 to .126', '10.10.0.127'],
            ['Servers', '50', '/26 (62 hosts)', '10.10.0.128', '.129 to .190', '10.10.0.191'],
            ['Guest', '25', '/27 (30 hosts)', '10.10.0.192', '.193 to .222', '10.10.0.223'],
            ['Link', '2', '/30 (2 hosts)', '10.10.0.224', '.225 to .226', '10.10.0.227'],
          ] },
          { t: 'note', kind: 'tip', v: 'Memorise the powers of two up to 256 and the mask octet values 128, 192, 224, 240, 248, 252. With those, every problem is a quick subtraction.' },
          { t: 'h', v: 'Practice set' },
          { t: 'table', head: ['#', 'Given', 'Network', 'Broadcast', 'Usable hosts'], rows: [
            ['1', '192.0.2.200/25', '192.0.2.128', '192.0.2.255', '126'],
            ['2', '10.1.1.70/27', '10.1.1.64', '10.1.1.95', '30'],
            ['3', '172.16.5.9/29', '172.16.5.8', '172.16.5.15', '6'],
            ['4', '203.0.113.130/28', '203.0.113.128', '203.0.113.143', '14'],
            ['5', '10.0.0.0/22', '10.0.0.0', '10.0.3.255', '1022'],
            ['6', '198.51.100.98/30', '198.51.100.96', '198.51.100.99', '2'],
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Cover the answers', v: 'Do problems 1 to 6 on paper using block size, then check against the table.' },
            { title: 'Check your own LAN', v: 'Run ip -br a and compute the network, broadcast and host count of your own interface.' },
            { title: 'Verify with code', v: 'Use the python3 one-liner above to confirm each answer.' },
          ] },
          { t: 'quiz', q: 'How many usable host addresses does a /27 provide?', options: ['32', '30', '62', '28'], answer: 1, why: '/27 leaves 5 host bits: 2^5 = 32 addresses, minus network and broadcast = 30.' },
          { t: 'quiz', q: 'A host has address 10.10.0.200/26. What is its broadcast address?', options: ['10.10.0.191', '10.10.0.199', '10.10.0.255', '10.10.0.223'], answer: 2, why: 'Block size is 64, so blocks start at 0, 64, 128 and 192. 200 lies in the 192 to 255 block, so the broadcast address is 10.10.0.255.' },
          { t: 'sources', v: [RFC, CF] },
        ],
      },
      {
        id: 'nw-05-ethernet-arp',
        title: 'N05. Ethernet, MAC, switches and ARP',
        mins: 16,
        icon: 'network',
        blocks: [
          { t: 'p', v: 'IP addresses get packets across the world, but on the final hop inside a LAN, delivery uses MAC addresses. This lesson covers how Ethernet frames move, how switches learn where devices are, and how ARP connects the IP world to the MAC world. It is also where many classic internal attacks happen.' },
          { t: 'badges', v: [{ icon: 'network', label: 'Ethernet' }, { icon: 'layers', label: 'Switch vs hub' }, { icon: 'search', label: 'ARP' }, { icon: 'bug', label: 'ARP spoofing' }] },
          { t: 'h', v: 'MAC addresses and frames' },
          { t: 'p', v: 'A MAC address is a 48-bit hardware identifier written as six hex pairs, e.g. 52:54:00:12:34:56. The first three bytes are the OUI, identifying the manufacturer. The broadcast MAC is ff:ff:ff:ff:ff:ff, delivered to everyone on the LAN. An Ethernet frame holds destination MAC, source MAC, EtherType (0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6), payload and a CRC check.' },
          { t: 'img', id: 'net:encapsulation', caption: 'The IP packet rides inside the Ethernet frame, and the frame is rebuilt at every hop.' },
          { t: 'h', v: 'Hub, switch, router' },
          { t: 'table', head: ['Device', 'Layer', 'Decides by', 'Behaviour'], rows: [
            ['Hub', '1', 'Nothing', 'Repeats every bit out of every port. Shared collision domain, easy to sniff.'],
            ['Switch', '2', 'Destination MAC', 'Learns which MAC is on which port; forwards only there. Unknown or broadcast is flooded.'],
            ['Router', '3', 'Destination IP', 'Connects different networks; each interface is its own broadcast domain.'],
            ['Wi-Fi AP', '1-2', 'MAC', 'Bridges wireless clients onto the wired LAN.'],
          ] },
          { t: 'visual', id: 'net-stack', caption: 'Frames and packets across the stack.' },
          { t: 'p', v: 'A switch builds a MAC address table by watching source addresses of incoming frames. When a frame arrives for a known destination it goes out one port only, which is both faster and harder to eavesdrop on than a hub. The table is finite, which is why MAC flooding attacks try to overflow it.' },
          { t: 'h', v: 'ARP: who has this IP?' },
          { t: 'p', v: 'To send to 10.0.0.20 on the same subnet, your host needs its MAC. It broadcasts an ARP request: "Who has 10.0.0.20? Tell 10.0.0.5." The owner replies unicast with its MAC, and the answer is cached for a few minutes. For off-subnet destinations your host ARPs for the gateway instead, then lets the router do the rest.' },
          { t: 'code', lang: 'bash', v: `# View the ARP/neighbour cache
ip neigh show
# Legacy equivalent
arp -n
# Force an ARP exchange with a lab host, then look again
ping -c 1 10.0.0.20 && ip neigh show 10.0.0.20
# Watch ARP on your own interface
sudo tcpdump -i eth0 -n -e arp` },
          { t: 'term', title: 'ARP request and reply', lines: [
            { k: 'cmd', v: 'sudo tcpdump -i eth0 -n -e arp -c 2' },
            { k: 'out', v: '11:20:01 aa:bb:cc:00:00:01 > ff:ff:ff:ff:ff:ff, ARP, Request who-has 10.0.0.20 tell 10.0.0.5' },
            { k: 'ok', v: '11:20:01 aa:bb:cc:00:00:14 > aa:bb:cc:00:00:01, ARP, Reply 10.0.0.20 is-at aa:bb:cc:00:00:14' },
            { k: 'cmd', v: 'ip neigh show' },
            { k: 'ok', v: '10.0.0.1 dev eth0 lladdr aa:bb:cc:00:00:01 REACHABLE' },
            { k: 'warn', v: '10.0.0.77 dev eth0 lladdr aa:bb:cc:00:00:14 STALE' },
            { k: 'err', v: '10.0.0.99 dev eth0 FAILED' },
          ] },
          { t: 'note', kind: 'warn', v: 'ARP has no authentication. On a LAN you control, a malicious host can reply with false answers (ARP spoofing) to become a man-in-the-middle. Defences: Dynamic ARP Inspection, port security, static entries for critical gateways, and encrypted protocols so intercepted data is useless. Only test this in your own isolated lab.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Read the cache', v: 'Run ip neigh show and identify your gateway MAC.' },
            { title: 'Trigger ARP', v: 'Ping another device on your own LAN and see a new entry appear.' },
            { title: 'Spot duplicates', v: 'Two IPs with the same MAC is normal for a router, suspicious for a workstation.' },
          ] },
          { t: 'quiz', q: 'What does a switch use to decide which port to forward a frame out of?', options: ['Destination IP address', 'Destination port number', 'Destination MAC address learned in its MAC table', 'Source IP address'], answer: 2, why: 'Switches operate at layer 2 and forward by destination MAC using a table learned from source addresses.' },
          { t: 'sources', v: [WS, NAG] },
        ],
      },
    ],
  },
  {
    title: '02 · Core protocols',
    lessons: [
      {
        id: 'nw-06-tcp-udp',
        title: 'N06. Ports, TCP and UDP',
        mins: 18,
        icon: 'repeat',
        blocks: [
          { t: 'p', v: 'IP gets a packet to the right machine. The transport layer gets it to the right program on that machine. It does this with port numbers, and offers two very different services: TCP for reliable ordered streams, UDP for fast, fire-and-forget datagrams.' },
          { t: 'badges', v: [{ icon: 'repeat', label: 'TCP' }, { icon: 'zap', label: 'UDP' }, { icon: 'target', label: 'Ports' }, { icon: 'check', label: 'Handshake' }] },
          { t: 'h', v: 'Ports' },
          { t: 'p', v: 'A port is a 16-bit number (0 to 65535). A connection is identified by four values: source IP, source port, destination IP, destination port. Servers listen on well-known ports (0 to 1023), clients use random ephemeral ports (roughly 32768 and up on Linux). IANA keeps the official registry.' },
          { t: 'table', head: ['Port', 'Proto', 'Service'], rows: [
            ['22', 'TCP', 'SSH'],
            ['25 / 587', 'TCP', 'SMTP (mail transfer / submission)'],
            ['53', 'UDP + TCP', 'DNS'],
            ['67 / 68', 'UDP', 'DHCP server / client'],
            ['80 / 443', 'TCP', 'HTTP / HTTPS'],
            ['123', 'UDP', 'NTP'],
            ['3389', 'TCP', 'Remote Desktop'],
          ] },
          { t: 'h', v: 'TCP: the three-way handshake' },
          { t: 'img', id: 'net:tcp-handshake', caption: 'SYN, SYN-ACK, ACK: both sides agree on starting sequence numbers.' },
          { t: 'steps', v: [
            { title: 'SYN', v: 'Client picks an initial sequence number (ISN) and sends a segment with the SYN flag.' },
            { title: 'SYN-ACK', v: 'Server picks its own ISN, acknowledges client ISN + 1, and sets SYN and ACK.' },
            { title: 'ACK', v: 'Client acknowledges server ISN + 1. The connection is now ESTABLISHED and data flows.' },
          ] },
          { t: 'p', v: 'Every byte in a TCP stream has a sequence number. The receiver acknowledges the next byte it expects, so lost data is detected and resent. The window field tells the sender how much unacknowledged data the receiver can buffer, giving flow control. Congestion control then slows the sender when the network drops packets.' },
          { t: 'h', v: 'Teardown' },
          { t: 'p', v: 'Connections close with FIN segments in each direction (FIN, ACK, FIN, ACK), or are killed abruptly by RST. After closing, the side that closed first keeps the socket in TIME_WAIT for a while so stray late packets cannot corrupt a new connection.' },
          { t: 'code', lang: 'bash', v: `# Listening sockets and owning processes
ss -tulpn
# Established TCP connections, numeric
ss -tn state established
# Test if a TCP port is open on a lab host (your own)
nc -zv lab.local 22
# Watch a handshake on your machine
sudo tcpdump -i any -n 'tcp[tcpflags] & (tcp-syn|tcp-fin) != 0' -c 6` },
          { t: 'term', title: 'Handshake in tcpdump', lines: [
            { k: 'cmd', v: "sudo tcpdump -i eth0 -n 'host 10.0.0.20 and port 22' -c 3" },
            { k: 'ok', v: 'IP 10.0.0.5.52044 > 10.0.0.20.22: Flags [S],  seq 1000, win 64240' },
            { k: 'ok', v: 'IP 10.0.0.20.22 > 10.0.0.5.52044: Flags [S.], seq 7000, ack 1001, win 65160' },
            { k: 'ok', v: 'IP 10.0.0.5.52044 > 10.0.0.20.22: Flags [.],  ack 7001' },
            { k: 'cmd', v: 'nc -zv lab.local 2222' },
            { k: 'err', v: 'nc: connect to lab.local port 2222 (tcp) failed: Connection refused' },
            { k: 'warn', v: 'Refused = host answered with RST. Timeout = probably filtered by a firewall.' },
          ] },
          { t: 'h', v: 'TCP vs UDP' },
          { t: 'table', head: ['Feature', 'TCP', 'UDP'], rows: [
            ['Connection', 'Yes, handshake first', 'None'],
            ['Reliability', 'Retransmits, ordered', 'Best effort'],
            ['Overhead', '20+ byte header, state kept', '8 byte header'],
            ['Good for', 'Web, email, SSH, file transfer', 'DNS queries, VoIP, video, games, QUIC'],
            ['Security angle', 'SYN floods, scans read RST/SYN-ACK', 'Spoofable, reflection/amplification attacks'],
          ] },
          { t: 'note', kind: 'info', v: 'A port scanner tells open from closed by the handshake reply: SYN-ACK means open, RST means closed, silence means filtered. Only ever scan hosts you own or are authorised to test.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'List listeners', v: 'Run ss -tulpn and identify which program owns each port.' },
            { title: 'Open a listener', v: 'In one terminal run python3 -m http.server 8000, in another run nc -zv 127.0.0.1 8000.' },
            { title: 'Watch it', v: 'Run sudo tcpdump -i lo -n port 8000 while repeating the test.' },
          ] },
          { t: 'quiz', q: 'In the three-way handshake, which flags does the server send in the second step?', options: ['SYN only', 'ACK only', 'FIN and ACK', 'SYN and ACK'], answer: 3, why: 'The server acknowledges the client SYN and sends its own SYN in the same segment: SYN-ACK.' },
          { t: 'sources', v: [RFC, MAN] },
        ],
      },
      {
        id: 'nw-07-dns',
        title: 'N07. DNS end to end',
        mins: 20,
        icon: 'search',
        blocks: [
          { t: 'p', v: 'Humans remember names, routers need numbers. The Domain Name System is the distributed, hierarchical database that translates one into the other. Nearly every connection begins with a DNS lookup, which makes DNS both essential and a rich target for attackers and a rich source of evidence for defenders.' },
          { t: 'badges', v: [{ icon: 'search', label: 'Resolvers' }, { icon: 'database', label: 'Records' }, { icon: 'repeat', label: 'TTL & cache' }, { icon: 'lock', label: 'DNSSEC' }] },
          { t: 'img', id: 'net:dns-hierarchy', caption: 'The DNS tree: root, TLDs, then the domain owner\'s authoritative servers.' },
          { t: 'h', v: 'The cast of servers' },
          { t: 'cards', v: [
            { icon: 'cpu', title: 'Stub resolver', v: 'The tiny client in your OS. Asks a recursive resolver and caches answers.' },
            { icon: 'server', title: 'Recursive resolver', v: 'Run by your ISP, company, or a public service. Does the legwork and caches results.' },
            { icon: 'globe', title: 'Root servers', v: '13 named server identities (many anycast instances). They know who runs each TLD.' },
            { icon: 'layers', title: 'TLD servers', v: 'Know the authoritative servers for each domain under .com, .org, .uk and so on.' },
            { icon: 'database', title: 'Authoritative', v: 'Hold the real records for a zone such as example.test. The final source of truth.' },
          ] },
          { t: 'img', id: 'net:dns-lookup', caption: 'A recursive lookup walking root, TLD and authoritative servers.' },
          { t: 'p', v: 'When the resolver has no cached answer it asks a root server, which refers it to the TLD servers, which refer it to the domain\'s authoritative servers, which return the record. The resolver caches every step for the record\'s TTL, so the next query is answered in microseconds.' },
          { t: 'h', v: 'Record types' },
          { t: 'table', head: ['Type', 'Maps', 'Example'], rows: [
            ['A', 'Name to IPv4', 'www.example.test. A 203.0.113.10'],
            ['AAAA', 'Name to IPv6', 'www.example.test. AAAA 2001:db8::10'],
            ['CNAME', 'Alias to canonical name', 'blog.example.test. CNAME www.example.test.'],
            ['MX', 'Mail server, with priority', 'example.test. MX 10 mail.example.test.'],
            ['TXT', 'Free text: SPF, DKIM, verification', 'example.test. TXT "v=spf1 -all"'],
            ['NS', 'Delegation to name servers', 'example.test. NS ns1.example.test.'],
            ['PTR', 'IP back to name (reverse)', '10.113.0.203.in-addr.arpa. PTR www.example.test.'],
          ] },
          { t: 'code', lang: 'bash', v: `# Basic lookup
dig example.test A
# Short output only
dig +short example.test MX
# Ask a specific resolver
dig @1.1.1.1 example.test AAAA
# Follow the delegation chain from the root yourself
dig +trace example.test
# Reverse lookup
dig -x 203.0.113.10
# Check SPF / TXT policy of a domain you own
dig +short example.test TXT` },
          { t: 'term', title: 'dig example.test', lines: [
            { k: 'cmd', v: 'dig example.test A' },
            { k: 'out', v: ';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4512' },
            { k: 'out', v: ';; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0' },
            { k: 'ok', v: 'example.test.   300  IN  A  203.0.113.10' },
            { k: 'out', v: ';; Query time: 23 msec' },
            { k: 'cmd', v: 'dig nonexist.example.test A' },
            { k: 'err', v: ';; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN' },
            { k: 'warn', v: 'NXDOMAIN = the name does not exist. SERVFAIL = the resolver could not get a valid answer.' },
          ] },
          { t: 'h', v: 'TTL and caching' },
          { t: 'p', v: 'Every record carries a Time To Live in seconds. A low TTL (60 to 300) makes changes spread quickly but increases load; a high TTL (86400) is efficient but slow to update. Running dig twice shows the TTL counting down as the resolver serves from cache. Attackers exploit caches with poisoning, tricking a resolver into storing a forged answer.' },
          { t: 'h', v: 'DNSSEC in brief' },
          { t: 'p', v: 'DNSSEC adds digital signatures to DNS data. Each zone signs its records (RRSIG) with a key published as DNSKEY, and the parent zone vouches for the child with a DS record, forming a chain of trust up to the root. A validating resolver rejects answers with bad signatures. DNSSEC proves authenticity and integrity but does NOT encrypt queries; that is what DNS over TLS and DNS over HTTPS are for.' },
          { t: 'note', kind: 'tip', v: 'Defenders: DNS logs reveal malware beaconing, DGA domains and data exfiltration via very long TXT or subdomain queries. Watch for odd volumes and high-entropy names.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Watch the TTL fall', v: 'Run dig example.com twice, 10 seconds apart, and compare the TTL.' },
            { title: 'Trace', v: 'Run dig +trace example.com and identify the root, TLD and authoritative steps.' },
            { title: 'Check your resolver', v: 'Run resolvectl status (or cat /etc/resolv.conf) to see who answers your queries.' },
          ] },
          { t: 'quiz', q: 'Which record would you check to see which servers accept email for a domain?', options: ['A', 'CNAME', 'NS', 'MX'], answer: 3, why: 'MX records list mail exchangers with priorities. NS lists name servers, A maps to IPv4.' },
          { t: 'sources', v: [CF, RFC] },
        ],
      },
      {
        id: 'nw-08-dhcp-nat',
        title: 'N08. DHCP and NAT',
        mins: 16,
        icon: 'zap',
        blocks: [
          { t: 'p', v: 'When you join Wi-Fi you type no IP address, and dozens of devices at home share one public IP. Two protocols make this possible: DHCP hands out addresses automatically, and NAT rewrites addresses at the edge. Both are everywhere and both have security consequences.' },
          { t: 'badges', v: [{ icon: 'zap', label: 'DORA' }, { icon: 'repeat', label: 'NAT / PAT' }, { icon: 'unlock', label: 'Port forwarding' }, { icon: 'globe', label: 'CGNAT' }] },
          { t: 'h', v: 'DHCP and the DORA dance' },
          { t: 'p', v: 'A new device has no address and does not know the server, so it broadcasts. DHCP runs over UDP: clients use port 68, servers port 67. The exchange has four steps, remembered as DORA.' },
          { t: 'steps', v: [
            { title: 'Discover', v: 'Client broadcasts from 0.0.0.0 to 255.255.255.255: "Is there a DHCP server?"' },
            { title: 'Offer', v: 'A server proposes an address, mask, gateway, DNS servers and a lease time.' },
            { title: 'Request', v: 'Client broadcasts which offer it accepts (so other servers can withdraw theirs).' },
            { title: 'Acknowledge', v: 'Server confirms; the lease begins. Clients renew at half the lease time.' },
          ] },
          { t: 'code', lang: 'bash', v: `# See your lease details (NetworkManager)
nmcli -f DHCP4 device show eth0
# Release and renew on your own lab VM (dhclient systems)
sudo dhclient -r eth0 && sudo dhclient -v eth0
# Watch DORA in a capture
sudo tcpdump -i eth0 -n -vv 'udp port 67 or udp port 68'` },
          { t: 'term', title: 'dhclient renewal', lines: [
            { k: 'cmd', v: 'sudo dhclient -v eth0' },
            { k: 'out', v: 'DHCPDISCOVER on eth0 to 255.255.255.255 port 67' },
            { k: 'ok', v: 'DHCPOFFER of 10.0.0.5 from 10.0.0.1' },
            { k: 'out', v: 'DHCPREQUEST for 10.0.0.5 on eth0 to 255.255.255.255 port 67' },
            { k: 'ok', v: 'DHCPACK of 10.0.0.5 from 10.0.0.1' },
            { k: 'ok', v: 'bound to 10.0.0.5 -- renewal in 21600 seconds' },
            { k: 'warn', v: 'DHCPOFFER of 10.0.0.66 from 10.0.0.250  <- second server, unexpected' },
          ] },
          { t: 'note', kind: 'warn', v: 'A rogue DHCP server on a LAN can point clients at a malicious gateway or DNS server. Switches offer DHCP snooping to only trust server replies from approved ports.' },
          { t: 'h', v: 'NAT and PAT' },
          { t: 'p', v: 'Private addresses like 10.0.0.5 cannot be routed on the internet. Your router therefore performs Network Address Translation: outbound packets get the router\'s public IP as source. Because many devices share one public address, the router also rewrites source ports (PAT, or NAT overload) and records each mapping in a translation table so replies go back to the right device.' },
          { t: 'img', id: 'net:nat', caption: 'Many private hosts sharing one public address through port translation.' },
          { t: 'table', head: ['Inside (private)', 'Translated (public)', 'Destination'], rows: [
            ['10.0.0.5:51514', '198.51.100.2:40001', '203.0.113.10:443'],
            ['10.0.0.6:51514', '198.51.100.2:40002', '203.0.113.10:443'],
            ['10.0.0.7:60211', '198.51.100.2:40003', '192.0.2.53:53'],
          ] },
          { t: 'p', v: 'Side effect: unsolicited inbound traffic has no mapping and is dropped, which works like an accidental firewall. It is not a real security control, but it does hide internal hosts.' },
          { t: 'h', v: 'Port forwarding and CGNAT' },
          { t: 'p', v: 'To host a service behind NAT you add a static rule, port forwarding: "public port 8443 goes to 10.0.0.20:443". That deliberately exposes that service, so keep it patched and minimal. Many ISPs now put customers behind Carrier-Grade NAT, sharing one public IP across many homes using 100.64.0.0/10. If your router WAN address is in that range, inbound forwarding is impossible without a VPN or tunnel.' },
          { t: 'visual', id: 'firewall-zones', caption: 'NAT sits at the edge between zones, usually alongside a firewall.' },
          { t: 'cards', v: [
            { icon: 'shield', title: 'Defence', v: 'Forward only what you must, use non-default ports as noise reduction only, and log the forwarded service.' },
            { icon: 'eye', title: 'Forensics', v: 'Public-side logs show only the NAT address. Tie them to a device using router NAT logs and timestamps.' },
          ] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Compare addresses', v: 'Run ip -br a for your private address, then curl -s https://ifconfig.me for your public one.' },
            { title: 'Check for CGNAT', v: 'Look at your router WAN address. 100.64.x.x to 100.127.x.x means CGNAT; it should differ from what ifconfig.me shows.' },
            { title: 'Read the lease', v: 'Find your lease time and DNS servers with nmcli or cat /var/lib/dhcp/dhclient.leases.' },
          ] },
          { t: 'quiz', q: 'What does PAT add over basic one-to-one NAT?', options: ['Encryption of traffic', 'Port translation so many hosts share one public IP', 'Automatic address assignment', 'Faster routing'], answer: 1, why: 'PAT rewrites source ports as well as addresses, tracking each flow in a table so many private hosts can share a single public address.' },
          { t: 'sources', v: [CF, RFC] },
        ],
      },
    ],
  },
]
