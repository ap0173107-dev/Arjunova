import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe2, GraduationCap, ClipboardCheck, LineChart } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { Eyebrow } from './ui.jsx'

const tracks = [
  'CBSE', 'ICSE', 'Cambridge IGCSE', 'Cambridge A-Level', 'IB', 'IIT JEE',
  'NEET', 'Olympiads', 'SAT', 'AP', 'GRE', 'GMAT',
]

const facts = [
  { icon: GraduationCap, title: 'Class 1 to competitive exams', body: 'One team from foundation to JEE and NEET.' },
  { icon: Globe2, title: '100% online', body: 'Live classes, from India or abroad.' },
  { icon: ClipboardCheck, title: 'Free diagnostic session', body: 'A clear baseline before you commit.' },
  { icon: LineChart, title: 'Weekly progress analytics', body: 'Students and parents see the same numbers.' },
]

const steps = [
  { title: 'Book a free demo', body: 'Tell us the class, board or exam. We reply within a day.' },
  { title: 'Take the diagnostic session', body: 'A live session that shows how we teach and sets your baseline.' },
  { title: 'Join a batch', body: 'Choose your course and start with a batch for your class level.' },
  { title: 'Follow progress weekly', body: 'Attendance, test scores and reports in one place, for students and parents.' },
]

export function TrustStrip() {
  const loop = [...tracks, ...tracks]
  return (
    <section aria-label="Boards and exams we teach" className="border-y border-border/10 bg-bg-elevated/50">
      <div className="group overflow-hidden py-5">
        <ul className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= tracks.length}
              className="flex items-center gap-10 pr-10 font-display font-bold text-lg text-ink/70 whitespace-nowrap"
            >
              {t}
              <span className="w-1.5 h-1.5 rounded-full bg-nova" />
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border/10">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 py-8">
          {facts.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <f.icon className="w-5 h-5 text-nova shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm leading-snug">{f.title}</p>
                <p className="mt-1 text-xs text-mist leading-relaxed">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="py-14 md:py-20 border-t border-border/10">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 font-display font-bold text-3xl md:text-4xl max-w-xl">
              From first call to weekly results.
            </h2>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-nova text-[#1B2130] font-semibold px-6 py-3 hover:brightness-105 transition-all">
            Book a free demo <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-nova/60 pt-5">
              <span className="text-xs text-mist">Step {i + 1}</span>
              <h3 className="mt-2 font-display font-bold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}