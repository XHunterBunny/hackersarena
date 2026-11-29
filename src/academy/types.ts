export type LBlock =
  | { t: 'p'; v: string }
  | { t: 'h'; v: string }
  | { t: 'code'; lang: string; v: string }
  | { t: 'note'; kind: 'tip' | 'warn' | 'info'; v: string }
  | { t: 'list'; v: string[] }
  | { t: 'steps'; v: { title: string; v: string }[] }
  | { t: 'visual'; id: string; caption?: string }
  | { t: 'img'; id: string; caption: string }
  | { t: 'term'; title: string; lines: { k: 'cmd' | 'out' | 'ok' | 'warn' | 'err'; v: string }[] }
  | { t: 'sources'; v: { label: string; url: string; note: string }[] }
  | { t: 'badges'; v: { icon: string; label: string }[] }
  | { t: 'cards'; v: { icon: string; title: string; v: string }[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'quiz'; q: string; options: string[]; answer: number; why: string }

export type Lesson = { id: string; title: string; mins: number; icon: string; blocks: LBlock[] }
export type Chapter = { title: string; lessons: Lesson[] }
export type Course = {
  id: string
  title: string
  tagline: string
  level: 'Beginner' | 'Intermediate' | 'Zero → Hero'
  color: string
  icon: string
  cover: string
  hero: string
  outcomes: string[]
  chapters: Chapter[]
}
