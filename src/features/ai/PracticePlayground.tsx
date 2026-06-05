import { practicePrompts } from '../../lib/courseData';

export function PracticePlayground() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-4">
        {practicePrompts.map((item) => (
          <article key={item.title} className="rounded-3xl bg-white p-5 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-han">{item.title}</p>
            <p className="mt-3 text-lg text-slate-700">{item.prompt}</p>
          </article>
        ))}
      </div>
      <form className="rounded-[2rem] bg-ink p-6 text-white shadow-soft">
        <label htmlFor="practice-goal" className="text-2xl font-bold">Practice goal</label>
        <textarea
          id="practice-goal"
          className="mt-4 min-h-48 w-full rounded-3xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-orange-100 focus:ring-2 focus:ring-han"
          placeholder="Example: Help me practice ordering coffee politely in Korean."
        />
        <button type="button" className="mt-4 rounded-full bg-han px-5 py-3 font-semibold transition hover:bg-red-600">
          Generate practice plan
        </button>
        <p className="mt-4 text-sm text-orange-100">Demo mode: wire this button to your preferred AI backend when ready.</p>
      </form>
    </section>
  );
}
