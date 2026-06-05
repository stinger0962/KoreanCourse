import { PageHeader } from '../components/PageHeader';
import { ProgressDashboard } from '../features/progress/ProgressDashboard';

export function ProgressPage() {
  return (
    <>
      <PageHeader
        eyebrow="Progress"
        title="See your Korean learning momentum."
        description="Track consistency, vocabulary acquisition, and speaking repetitions from one focused dashboard."
      />
      <ProgressDashboard />
    </>
  );
}
