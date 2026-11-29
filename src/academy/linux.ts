import type { Course } from './types'
import { linuxA } from './linux-a'
import { linuxB } from './linux-b'
import { linuxC } from './linux-c'

export const linuxCourse: Course = {
  id: 'linux-zero-hero',
  title: 'Linux: Zero to Hero',
  tagline: 'From your first command to hardening a real server. Every lesson has a safe practice section you can run on your own machine.',
  level: 'Zero → Hero',
  color: '#ffb547',
  icon: 'terminal',
  cover: 'https://images.unsplash.com/photo-1787374335712-823b4fa630e7?w=900&h=560&fit=crop&auto=format',
  hero: 'https://images.unsplash.com/photo-1789805142339-f070a351b8a8?w=1400&h=600&fit=crop&auto=format',
  outcomes: [
    'Navigate, search and edit from the terminal with confidence',
    'Understand users, permissions, processes and services',
    'Write reliable Bash scripts and schedule them',
    'Harden and audit a server you own, then run training labs in containers',
  ],
  chapters: [...linuxA, ...linuxB, ...linuxC],
}
