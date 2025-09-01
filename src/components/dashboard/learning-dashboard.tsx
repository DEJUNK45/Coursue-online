'use client';

import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { Course } from '@/types';
import { ALL_TAGS, DEMO_COURSES, MENTORS } from "@/lib/data";
import { filterCourses, computeStats } from "@/lib/course-utils";
import { Icon } from "./icons";
import { Avatar } from "./Avatar";
import { Chip } from "./Chip";
import { CourseCard } from "./CourseCard";
import { TestPanel } from "./TestPanel";
import { MiniBarChart } from "./MiniBarChart";

// Guard for environments that might expect a `invoke` function (e.g., Tauri/RPC)
// This no-op function prevents a ReferenceError during preview or runtime.
if (typeof globalThis !== "undefined" && (globalThis as any).invoke === "undefined") {
  (globalThis as any).invoke = (..._args: any[]) => undefined;
}

export default function LearningDashboard() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("ALL");
  const [courses, setCourses] = useState<Course[]>(DEMO_COURSES);
  const [followed, setFollowed] = useState<Record<number, boolean>>({});

  const filtered = useMemo(() => filterCourses(courses, query, activeTag), [courses, query, activeTag]);
  const stats = useMemo(() => computeStats(courses), [courses]);

  const chartData = [
    { label: "12 Aug", v: 3 },
    { label: "17 Aug", v: 6 },
    { label: "21 Aug", v: 4 },
    { label: "25 Aug", v: 7 },
  ];

  const toggleWatched = (id: number) => setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, watched: !c.watched } : c)));
  const toggleFollow = (id: number) => setFollowed((f) => ({ ...f, [id]: !f[id] }));

  const handleDummyClick = () => {
    // Placeholder function for clickable elements
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-full mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[240px_1fr_320px] gap-6">
        {/* Sidebar */}
        <aside className="hidden md:flex bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4 flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white grid place-items-center font-bold">C</div>
            <div className="font-semibold">Coursue</div>
          </div>
          <nav className="text-sm space-y-1">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 text-white w-full text-left" onClick={handleDummyClick}><Icon.Home className="w-4 h-4"/>Dashboard</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left" onClick={handleDummyClick}><Icon.Inbox className="w-4 h-4"/>Inbox</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left" onClick={handleDummyClick}><Icon.Book className="w-4 h-4"/>Lesson</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left" onClick={handleDummyClick}><Icon.Grid className="w-4 h-4"/>Task</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left" onClick={handleDummyClick}><Icon.Star className="w-4 h-4"/>Group</button>
          </nav>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">Friends</div>
            <div className="space-y-2">
              {"Bagas Maulpe, Sier Dandy, Jhon Tosam".split(", ").map((n, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Avatar name={n} size={26} />
                  <div className="text-sm">{n}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 space-y-2 text-sm">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left" onClick={handleDummyClick}>Setting</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-rose-50 text-rose-700 w-full text-left" onClick={handleDummyClick}><Icon.Logout className="w-4 h-4"/>Logout</button>
          </div>
        </aside>

        {/* Konten utama */}
        <main className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Icon.Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"/>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your course…"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button className="p-2.5 rounded-xl bg-white border border-slate-200" aria-label="Notifications" onClick={handleDummyClick}><Icon.Bell className="w-4 h-4"/></button>
            <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-2 py-1">
              <Avatar name="Jason Ranti" size={28} />
              <div className="text-sm hidden sm:block">Jason Ranti</div>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-2xl p-6 text-white shadow-sm">
            <div className="text-sm opacity-90">ONLINE COURSE</div>
            <h2 className="text-2xl md:text-3xl font-semibold mt-1">Sharpen Your Skills with Professional Online Courses</h2>
            <div className="mt-4 flex items-center gap-3">
              <button className="px-4 py-2 rounded-xl bg-white text-slate-900 font-medium" onClick={handleDummyClick}>Join Now</button>
              <div className="text-sm opacity-90 hidden sm:block">Continue your learning journey</div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Chip label="All" active={activeTag === "ALL"} onClick={() => setActiveTag("ALL")} countText={`${courses.length} courses`} />
            {ALL_TAGS.map((t) => (
              <Chip key={t} label={t} active={activeTag === t} onClick={() => setActiveTag(t)} countText={`${courses.filter((c)=>c.tag.toLowerCase().includes(t.toLowerCase())).length} watched`} />
            ))}
          </div>

          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Continue Watching</h3>
              <div className="text-sm text-slate-500">{filtered.length} shown</div>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-1 -m-4 p-4">
              {filtered.length > 0 ? filtered.map((c) => (
                <CourseCard key={c.id} course={c} onToggleWatched={toggleWatched} />
              )) : (
                <div className="text-sm text-slate-500 pl-4">No course found.</div>
              )}
            </div>
            <TestPanel />
          </section>

          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Your Lesson</h3>
              <button className="text-sm text-indigo-600" onClick={handleDummyClick}>See all</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="p-2">Mentor</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Category</th>
                    <th className="p-2">Title</th>
                    <th className="p-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.slice(0, 3).map((c) => (
                    <tr key={c.id} className="border-t border-slate-100">
                      <td className="p-2"><div className="flex items-center gap-2"><Avatar name={c.mentor} size={24} />{c.mentor}</div></td>
                      <td className="p-2">27/09/2025</td>
                      <td className="p-2"><span className="px-2 py-0.5 rounded-full bg-slate-100">{c.tag}</span></td>
                      <td className="p-2">{c.title}</td>
                      <td className="p-2 text-right">
                        <button className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs inline-flex items-center gap-2" onClick={handleDummyClick}><Icon.Play className="w-3.5 h-3.5"/>Play</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>

        {/* Panel kanan */}
        <aside className="hidden lg:block space-y-6">
          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
            <div className="flex items-center gap-3">
              <Avatar name="Jason Ranti" size={44} />
              <div>
                <div className="text-sm text-slate-500">Good Morning,</div>
                <div className="font-semibold">Jason 👋</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-2xl font-bold">{stats.watched}</div>
                <div className="text-xs text-slate-500">Watched</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-xs text-slate-500">Courses</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.progressAvg}%</div>
                <div className="text-xs text-slate-500">Avg.Progress</div>
              </div>
            </div>
            <div className="mt-4">
              <MiniBarChart data={chartData} />
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Your mentor</h3>
              <button className="text-sm text-indigo-600" onClick={handleDummyClick}>See all</button>
            </div>
            <div className="space-y-3">
              {MENTORS.map((m) => (
                <div key={m.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar name={m.name} size={28} />
                    <div>
                      <div className="text-sm font-medium">{m.name}</div>
                      <div className="text-xs text-slate-500">{m.role}</div>
                    </div>
                  </div>
                  <button onClick={() => toggleFollow(m.id)} className={cn("px-3 py-1.5 rounded-lg text-xs border", followed[m.id] ? "bg-slate-100 border-slate-200" : "bg-slate-900 text-white border-slate-900")}>{followed[m.id] ? "Following" : "Follow"}</button>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <footer className="max-w-full mx-auto px-4 pb-8 text-xs text-center text-slate-500">© {new Date().getFullYear()} Learning Dashboard Demo</footer>
    </div>
  );
}
