import { beginnerConversationCourse } from './curriculum';
import type { ActivityFormat, CourseProgression, DifficultyLevel, LessonSession, SkillFocus, Topic } from './types';

export interface SessionRequest {
  completedSessionIds?: string[];
  preferredTopic?: Topic;
  preferredSkill?: SkillFocus;
  maxDurationMinutes?: number;
  includeFormats?: ActivityFormat[];
  level?: DifficultyLevel;
}

export interface SessionPlan {
  session: LessonSession;
  rationale: string[];
  estimatedDurationMinutes: number;
}

export function getNextLessonSession(
  request: SessionRequest = {},
  course: CourseProgression = beginnerConversationCourse,
): SessionPlan {
  const completed = new Set(request.completedSessionIds ?? []);
  const candidates = course.sessions.filter((session) => !completed.has(session.id));
  const [session] = rankSessions(candidates, request);

  if (!session) {
    throw new Error('No lesson sessions are available for this course progression.');
  }

  return {
    session,
    rationale: buildRationale(session, request),
    estimatedDurationMinutes: totalActivityMinutes(session),
  };
}

export function buildDailySessionQueue(
  days: number,
  request: SessionRequest = {},
  course: CourseProgression = beginnerConversationCourse,
): SessionPlan[] {
  const completed = new Set(request.completedSessionIds ?? []);
  const queue: SessionPlan[] = [];

  const daysToPlan = Math.max(0, Math.min(days, course.sessions.length - completed.size));

  for (let day = 0; day < daysToPlan; day += 1) {
    const plan = getNextLessonSession({ ...request, completedSessionIds: [...completed] }, course);
    queue.push(plan);
    completed.add(plan.session.id);
  }

  return queue;
}

export function filterActivitiesForMicroSession(
  session: LessonSession,
  maxDurationMinutes = session.targetDurationMinutes,
): LessonSession {
  let usedMinutes = 0;
  const activities = session.activities.filter((activity) => {
    if (usedMinutes + activity.minutes > maxDurationMinutes) {
      return false;
    }

    usedMinutes += activity.minutes;
    return true;
  });

  const selectedActivities = activities.length > 0 ? activities : session.activities.slice(0, 1);

  return {
    ...session,
    targetDurationMinutes: clampTargetDuration(usedMinutes || selectedActivities[0]?.minutes || 5),
    activities: selectedActivities,
  };
}

function rankSessions(sessions: LessonSession[], request: SessionRequest): LessonSession[] {
  return [...sessions].sort((left, right) => scoreSession(right, request) - scoreSession(left, request));
}

function scoreSession(session: LessonSession, request: SessionRequest): number {
  let score = 0;

  if (request.preferredTopic === session.topic) {
    score += 4;
  }

  if (request.level === session.level) {
    score += 3;
  }

  if (request.preferredSkill && session.activities.some((activity) => activity.primarySkill === request.preferredSkill)) {
    score += 2;
  }

  if (request.includeFormats?.some((format) => session.activities.some((activity) => activity.format === format))) {
    score += 2;
  }

  if (request.maxDurationMinutes && totalActivityMinutes(session) <= request.maxDurationMinutes) {
    score += 1;
  }

  return score;
}

function buildRationale(session: LessonSession, request: SessionRequest): string[] {
  const rationale = [`Next uncompleted session in the beginner conversation progression: ${session.title}.`];

  if (request.preferredTopic === session.topic) {
    rationale.push(`Matches preferred topic: ${session.topic}.`);
  }

  if (request.preferredSkill && session.activities.some((activity) => activity.primarySkill === request.preferredSkill)) {
    rationale.push(`Includes preferred skill focus: ${request.preferredSkill}.`);
  }

  if (session.checkpoint) {
    rationale.push(`Completes checkpoint: ${session.checkpoint.title}.`);
  }

  return rationale;
}

function totalActivityMinutes(session: LessonSession): number {
  return session.activities.reduce((total, activity) => total + activity.minutes, 0);
}

function clampTargetDuration(minutes: number): LessonSession['targetDurationMinutes'] {
  if (minutes <= 5) return 5;
  if (minutes >= 10) return 10;

  return minutes as LessonSession['targetDurationMinutes'];
}
