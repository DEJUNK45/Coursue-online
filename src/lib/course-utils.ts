import type { Course } from '@/types';

export const filterCourses = (courses: Course[], query: string, activeTag: string): Course[] => {
  return courses.filter((c) => {
    const q = (query || "").trim().toLowerCase();
    const okQ = !q || c.title.toLowerCase().includes(q) || c.mentor.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q);
    const okTag = activeTag === "ALL" || c.tag.toLowerCase().includes(String(activeTag).toLowerCase());
    return okQ && okTag;
  });
};

export const computeStats = (courses: Course[]) => {
  const total = courses.length;
  const watched = courses.filter((c) => c.watched).length;
  const progressAvg = Math.round(courses.reduce((a, b) => a + Number(b.progress || 0), 0) / (total || 1));
  return { total, watched, progressAvg };
};
