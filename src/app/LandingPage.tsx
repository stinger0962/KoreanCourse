import { Link } from 'react-router-dom';
import { MetricCard } from '../components/MetricCard';
import { progressMetrics } from '../lib/courseData';

const pillars = [
  'Ten-minute daily sessions built around useful situations.',
  'Progress analytics that turn consistency into visible momentum.',
  'AI practice prompts for writing, speaking, and role-play drills.',
];

export function LandingPage() {
  return (
    <div className="space-y-12">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-han">한국어 루틴</p>
          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Learn Korean with a calm daily rhythm.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-600">
            KoreanCourse combines bite-sized lessons, visible progress tracking, curated references, and AI-assisted practice so each study session has a clear next step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-full bg-han px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-red-600" to="/learn">
              Start today&apos;s lesson
            </Link>
            <Link className="rounded-full bg-white px-6 py-3 font-semibold text-ink shadow-soft transition hover:bg-orange-50" to="/playground">
              Try AI practice
            </Link>
          </div>
        </div>
        <aside className="rounded-[2rem] bg-ink p-8 text-white shadow-soft">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200">Today&apos;s pattern</p>
          <p className="mt-6 text-6xl font-black">주세요</p>
          <p className="mt-4 text-lg text-orange-100">Use this phrase to ask for something politely: “커피 하나 주세요.”</p>
          <div className="mt-8 rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-orange-100">Recommended session</p>
            <p className="mt-2 text-2xl font-bold">Cafe order role-play · 10 min</p>
          </div>
        </aside>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {progressMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="rounded-[2rem] border border-orange-100 bg-white p-8 shadow-soft">
        <h2 className="text-3xl font-bold">Designed for sustainable fluency</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <div key={pillar} className="rounded-3xl bg-orange-50 p-5">
              <span className="text-sm font-bold text-han">0{index + 1}</span>
              <p className="mt-3 text-slate-700">{pillar}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
