/**
 * Course domain model for short beginner Korean sessions.
 *
 * The model intentionally prioritizes conversation, listening, and speaking.
 * Reading is represented as "reading-lite" support instead of as a primary goal.
 */

export type ActivityFormat =
  | 'pronunciation'
  | 'listening'
  | 'grammar-micro-lesson'
  | 'real-world-dialogue'
  | 'situation-practice'
  | 'speaking-prompt'
  | 'reading-lite'
  | 'vocabulary-recall'
  | 'playground-free-practice';

export type Topic =
  | 'hangul-sound-awareness'
  | 'greetings-and-politeness'
  | 'introductions'
  | 'numbers-and-prices'
  | 'ordering-food-and-drinks'
  | 'directions-and-transportation'
  | 'shopping-and-payments'
  | 'time-and-scheduling'
  | 'likes-dislikes-and-preferences'
  | 'help-clarification-and-repair'
  | 'social-small-talk'
  | 'travel-survival';

export type SkillFocus =
  | 'listening-comprehension'
  | 'pronunciation'
  | 'speaking-confidence'
  | 'conversation-repair'
  | 'grammar-patterns'
  | 'vocabulary-retrieval'
  | 'cultural-pragmatics'
  | 'reading-support';

export type DifficultyLevel =
  | 'absolute-beginner'
  | 'beginner-1'
  | 'beginner-2'
  | 'confident-beginner';

export interface LessonActivity {
  id: string;
  title: string;
  format: ActivityFormat;
  minutes: number;
  primarySkill: SkillFocus;
  secondarySkills?: SkillFocus[];
  prompt: string;
  learnerAction: string;
  sampleLanguage?: string[];
  successCriteria: string[];
}

export interface ProgressCheckpoint {
  id: string;
  title: string;
  afterSessionId: string;
  canDoStatements: string[];
  recommendedReviewFormats: ActivityFormat[];
}

export interface LessonSession {
  id: string;
  title: string;
  level: DifficultyLevel;
  topic: Topic;
  targetDurationMinutes: 5 | 6 | 7 | 8 | 9 | 10;
  goals: string[];
  activities: LessonActivity[];
  reviewFromSessionIds?: string[];
  checkpoint?: ProgressCheckpoint;
}

export interface CourseProgression {
  id: string;
  title: string;
  audience: string;
  designPrinciples: string[];
  sessions: LessonSession[];
  checkpoints: ProgressCheckpoint[];
}
