import { useSyncExternalStore } from 'react'
import type { Course } from './types'

/* Local-only learner state: completed lessons, quiz answers, last position, streak. */
type State = {
  done: Record<string, number>          // `${course}/${lesson}` -> completed at (ms)
  quiz: Record<string, boolean>         // `${course}/${lesson}#${n}` -> answered correctly
  last: { course: string; lesson: string; at: number } | null
  days: string[]                        // ISO dates with activity
}

const KEY = 'nullroot.academy.v1'
const empty: State = { done: {}, quiz: {}, last: null, days: [] }
let state: State = load()
const subs = new Set<() => void>()

function load(): State {
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return empty }
}
function set(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode */ }
  subs.forEach(f => f())
}
const today = () => new Date().toISOString().slice(0, 10)
const touch = (s: State) => (s.days.includes(today()) ? s.days : [...s.days, today()].slice(-120))

export function useProgress() {
  return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => state)
}

export const progress = {
  visit(course: string, lesson: string) {
    if (state.last?.course === course && state.last.lesson === lesson) return
    set({ ...state, last: { course, lesson, at: Date.now() }, days: touch(state) })
  },
  toggle(course: string, lesson: string) {
    const k = `${course}/${lesson}`, done = { ...state.done }
    if (done[k]) delete done[k]; else done[k] = Date.now()
    set({ ...state, done, days: touch(state) })
  },
  complete(course: string, lesson: string) {
    const k = `${course}/${lesson}`
    if (!state.done[k]) set({ ...state, done: { ...state.done, [k]: Date.now() }, days: touch(state) })
  },
  answer(course: string, lesson: string, n: number, ok: boolean) {
    const k = `${course}/${lesson}#${n}`
    if (!(k in state.quiz)) set({ ...state, quiz: { ...state.quiz, [k]: ok }, days: touch(state) })
  },
  reset(course?: string) {
    if (!course) return set(empty)
    const keep = (k: string) => !k.startsWith(course + '/')
    set({
      ...state,
      done: Object.fromEntries(Object.entries(state.done).filter(([k]) => keep(k))),
      quiz: Object.fromEntries(Object.entries(state.quiz).filter(([k]) => keep(k))),
      last: state.last?.course === course ? null : state.last,
    })
  },
}

export const isDone = (s: State, c: string, l: string) => !!s.done[`${c}/${l}`]

export function courseStats(s: State, c: Course) {
  const lessons = c.chapters.flatMap(ch => ch.lessons)
  const done = lessons.filter(l => isDone(s, c.id, l.id)).length
  const mins = lessons.reduce((a, l) => a + l.mins, 0)
  const left = lessons.filter(l => !isDone(s, c.id, l.id)).reduce((a, l) => a + l.mins, 0)
  const qs = Object.entries(s.quiz).filter(([k]) => k.startsWith(c.id + '/'))
  const next = lessons.find(l => !isDone(s, c.id, l.id)) ?? lessons[0]
  // resume where the learner actually was, unless that lesson is already finished
  const resume = s.last?.course === c.id && !isDone(s, c.id, s.last.lesson) ? lessons.find(l => l.id === s.last!.lesson) ?? next : next
  return {
    total: lessons.length, done, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
    mins, left, resume, started: done > 0 || s.last?.course === c.id,
    quizTotal: qs.length, quizOk: qs.filter(([, v]) => v).length,
  }
}

export function streak(s: State) {
  const set = new Set(s.days)
  let n = 0
  const d = new Date()
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1)
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1) }
  return n
}

export const XP = (s: State) => Object.keys(s.done).length * 50 + Object.values(s.quiz).filter(Boolean).length * 20
export const rank = (xp: number) =>
  ([[0, 'script-kiddie'], [500, 'packet-sniffer'], [1500, 'shell-popper'], [3500, 'root-seeker'], [6000, 'arena//root']] as const)
    .reduce((r, [min, name]) => (xp >= min ? name : r), 'script-kiddie' as string)
