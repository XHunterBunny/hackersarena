import type { Course } from './types'
import { netA } from './net-a'
import { netB } from './net-b'
import { netC } from './net-c'

export const netCourse: Course = {
  id: 'networking-internet',
  title: 'Networking & the Internet: Zero to Hero',
  tagline: 'How packets, DNS, TLS and the web really work, with animated GIFs, packet diagrams and safe hands-on captures you run on your own lab.',
  level: 'Zero → Hero',
  color: '#37d6ff',
  icon: 'globe',
  cover: 'https://images.unsplash.com/photo-1691435828932-911a7801adfb?w=900&h=560&fit=crop&auto=format',
  hero: 'https://images.unsplash.com/photo-1680992046626-418f7e910589?w=1400&h=600&fit=crop&auto=format',
  outcomes: [
    'Explain what happens between typing a URL and seeing the page',
    'Plan subnets, read packet headers and follow a TCP/TLS handshake',
    'Capture and analyse your own traffic with Wireshark, curl, dig and nmap',
    'Design and monitor a segmented, firewalled network',
  ],
  chapters: [...netA, ...netB, ...netC],
}
