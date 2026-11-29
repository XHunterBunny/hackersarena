const png = ['osi-tcpip', 'ipv4-header', 'cidr-cheatsheet', 'dns-hierarchy', 'http-anatomy', 'tls-chain']
const gif = ['tcp-handshake', 'dns-lookup', 'traceroute', 'encapsulation', 'nat', 'tls-handshake']

const files = import.meta.glob('../assets/net/*.{png,gif}', { eager: true, import: 'default' }) as Record<string, string>
const webFiles = import.meta.glob('../assets/web/*.{png,gif}', { eager: true, import: 'default' }) as Record<string, string>

export const MEDIA: Record<string, string> = {}
for (const n of png) MEDIA[`net:${n}`] = files[`../assets/net/${n}.png`]
for (const n of gif) MEDIA[`net:${n}`] = files[`../assets/net/${n}.gif`]

MEDIA['web:request-flow'] = webFiles['../assets/web/web-request-flow.gif']
MEDIA['web:cookies-sop-cors'] = webFiles['../assets/web/cookies-sop-cors.png']
MEDIA['csrf:attack-flow'] = webFiles['../assets/web/csrf-attack-flow.gif']
MEDIA['csrf:defense-matrix'] = webFiles['../assets/web/csrf-defense-matrix.png']
