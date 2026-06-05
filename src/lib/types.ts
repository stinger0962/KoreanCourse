export type VocabularyItem = {
  korean: string;
  romanization: string;
  english: string;
};

export type DialogueLine = {
  speaker: string;
  korean: string;
  english: string;
};

export type Lesson = {
  title: string;
  level: string;
  focus: string;
  vocabulary: VocabularyItem[];
  dialogue: DialogueLine[];
};

export type ProgressMetric = {
  label: string;
  value: string;
  detail: string;
};

export type ResourceLink = {
  title: string;
  url: string;
  description: string;
};

export type PracticePrompt = {
  title: string;
  prompt: string;
};
