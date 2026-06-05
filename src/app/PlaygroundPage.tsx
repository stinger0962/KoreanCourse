import { PageHeader } from '../components/PageHeader';
import { PracticePlayground } from '../features/ai/PracticePlayground';

export function PlaygroundPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI practice"
        title="Generate practice from what you learned today."
        description="Start with guided prompts for role-play, writing, and pronunciation. This area is ready to connect to an AI service when credentials are available."
      />
      <PracticePlayground />
    </>
  );
}
