import { PageHeader } from '../components/PageHeader';
import { LessonSession } from '../features/course/LessonSession';

export function LearnPage() {
  return (
    <>
      <PageHeader
        eyebrow="Daily lesson"
        title="Practice one real-life Korean moment."
        description="Study key vocabulary, read the sample dialogue, and finish with a speaking task you can repeat until it feels natural."
      />
      <LessonSession />
    </>
  );
}
