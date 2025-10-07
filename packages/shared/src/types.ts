export type Role = 'ADMIN'|'INSTRUCTOR'|'STUDENT';
export interface ScheduleLessonDto { studentId: number; instructorId: number; startAt: string; endAt: string; }
