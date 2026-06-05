import type { Lesson, PracticePrompt, ProgressMetric, ResourceLink } from './types';

export const todayLesson: Lesson = {
  title: 'Ordering at a cafe',
  level: 'Beginner A1',
  focus: 'Polite requests with 주세요',
  vocabulary: [
    { korean: '커피', romanization: 'keopi', english: 'coffee' },
    { korean: '물', romanization: 'mul', english: 'water' },
    { korean: '하나', romanization: 'hana', english: 'one' },
    { korean: '주세요', romanization: 'juseyo', english: 'please give me' },
  ],
  dialogue: [
    { speaker: 'Barista', korean: '어서 오세요. 무엇을 드릴까요?', english: 'Welcome. What would you like?' },
    { speaker: 'Learner', korean: '아이스 커피 하나 주세요.', english: 'One iced coffee, please.' },
    { speaker: 'Barista', korean: '네, 잠시만 기다려 주세요.', english: 'Sure, please wait a moment.' },
  ],
};

export const progressMetrics: ProgressMetric[] = [
  { label: 'Current streak', value: '8 days', detail: 'Your best streak is 14 days.' },
  { label: 'Words mastered', value: '142', detail: '18 cafe and travel words added this week.' },
  { label: 'Speaking reps', value: '36', detail: '12 pronunciation drills completed today.' },
];

export const resources: ResourceLink[] = [
  { title: 'Talk To Me In Korean', url: 'https://talktomeinkorean.com', description: 'Structured grammar explanations, podcasts, and workbooks.' },
  { title: 'How to Study Korean', url: 'https://www.howtostudykorean.com', description: 'Detailed grammar lessons with sentence examples.' },
  { title: 'Naver Dictionary', url: 'https://en.dict.naver.com', description: 'Dictionary, examples, audio, and usage references.' },
];

export const practicePrompts: PracticePrompt[] = [
  { title: 'Role-play', prompt: 'Ask for two waters and one hot coffee using polite Korean.' },
  { title: 'Micro-writing', prompt: 'Write a three-sentence cafe order and include 감사합니다.' },
  { title: 'Pronunciation', prompt: 'Practice 주세요 slowly, then in a full sentence: 물 하나 주세요.' },
];
