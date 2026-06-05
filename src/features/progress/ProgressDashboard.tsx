import { MetricCard } from '../../components/MetricCard';
import { progressMetrics } from '../../lib/courseData';

const weeklyPlan = ['Cafe requests', 'Native numbers', 'Time phrases', 'Travel directions', 'Review day'];

export function ProgressDashboard() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {progressMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </div>
      <article className="rounded-[2rem] bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-bold">This week&apos;s path</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-5">
          {weeklyPlan.map((item, index) => (
            <div key={item} className="rounded-2xl bg-orange-50 p-4">
              <p className="text-sm font-bold text-han">Day {index + 1}</p>
              <p className="mt-2 font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
