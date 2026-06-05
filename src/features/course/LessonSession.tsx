import { todayLesson } from '../../lib/courseData';

export function LessonSession() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <article className="rounded-[2rem] bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold text-han">{todayLesson.level}</p>
        <h2 className="mt-2 text-3xl font-bold">{todayLesson.title}</h2>
        <p className="mt-3 text-slate-600">Focus: {todayLesson.focus}</p>
        <div className="mt-6 space-y-3">
          {todayLesson.vocabulary.map((item) => (
            <div key={item.korean} className="rounded-2xl border border-orange-100 p-4">
              <p className="text-2xl font-bold">{item.korean}</p>
              <p className="text-sm text-slate-500">{item.romanization} · {item.english}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-[2rem] bg-ink p-6 text-white shadow-soft">
        <h2 className="text-2xl font-bold">Dialogue</h2>
        <div className="mt-6 space-y-4">
          {todayLesson.dialogue.map((line) => (
            <div key={`${line.speaker}-${line.korean}`} className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm uppercase tracking-wide text-orange-200">{line.speaker}</p>
              <p className="mt-2 text-2xl font-semibold">{line.korean}</p>
              <p className="mt-2 text-orange-100">{line.english}</p>
            </div>
          ))}
        </div>
        <button className="mt-6 rounded-full bg-han px-5 py-3 font-semibold text-white transition hover:bg-red-600">
          Mark lesson complete
        </button>
      </article>
    </section>
  );
}
