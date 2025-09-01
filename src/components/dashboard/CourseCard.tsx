import type { Course } from '@/types';
import { cn } from '@/lib/utils';
import { Progress } from './Progress';

type CourseCardProps = {
  course: Course;
  onToggleWatched: (id: number) => void;
};

export const CourseCard = ({ course, onToggleWatched }: CourseCardProps) => (
  <div className="min-w-[250px] flex-shrink-0 bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
    <div className="h-32 bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url(${course.cover})` }} />
    <div className="p-3 space-y-2">
      <div className="flex items-center gap-2 text-xs">
        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">{course.tag}</span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-500">{course.duration}m</span>
      </div>
      <div className="font-medium leading-snug">{course.title}</div>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>by {course.mentor}</span>
        <button
          onClick={() => onToggleWatched(course.id)}
          className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs", course.watched ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-white text-slate-600 border-slate-200")}
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: course.watched ? '#10b981' : '#cbd5e1' }} />
          {course.watched ? "Watched" : "Watch"}
        </button>
      </div>
      <Progress value={course.progress} />
    </div>
  </div>
);
