import { PageHeader } from '../components/PageHeader';
import { resources } from '../lib/courseData';

export function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Keep trusted Korean references close."
        description="Use these external learning resources when you want deeper grammar context, more examples, or dictionary support."
      />
      <section className="grid gap-5 md:grid-cols-3">
        {resources.map((resource) => (
          <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer" className="rounded-[2rem] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:bg-orange-50">
            <h2 className="text-2xl font-bold">{resource.title}</h2>
            <p className="mt-4 text-slate-600">{resource.description}</p>
            <p className="mt-6 text-sm font-semibold text-han">Open resource →</p>
          </a>
        ))}
      </section>
    </>
  );
}
