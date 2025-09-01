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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ActivityChart } from "./ActivityChart";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Book, CreditCard, Diamond, MessageSquare, PlusCircle, ClipboardList } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type View = 'dashboard' | 'inbox' | 'lessons' | 'tasks' | 'groups' | 'course-detail';

const PlaceholderView = ({ title }: { title: string }) => (
  <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm text-slate-500 mt-2">Konten untuk {title} akan ditampilkan di sini.</p>
  </div>
);

const CourseDetailView = ({ course, onBack }: { course: Course; onBack: () => void }) => (
  <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
    <button onClick={onBack} className="text-sm text-indigo-600 mb-4">{"<"} Kembali ke Dashboard</button>
    <div className="aspect-video bg-slate-200 rounded-lg mb-4">
      <img src={course.cover} alt={course.title} className="w-full h-full object-cover rounded-lg" />
    </div>
    <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
    <div className="text-sm text-slate-500 mb-4">oleh {course.mentor}</div>
    
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Video Pembelajaran</h3>
        <div className="mt-2 p-4 border rounded-lg bg-slate-50">
          Video akan dimuat di sini.
        </div>
      </div>
       <div>
        <h3 className="text-lg font-semibold">Kuis</h3>
        <div className="mt-2 p-4 border rounded-lg bg-slate-50">
          Kuis akan ditampilkan di sini.
        </div>
      </div>
    </div>
  </div>
);

const LessonsView = () => (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
      <h3 className="text-xl font-bold mb-4">Lessons</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEMO_COURSES.map((course) => (
          <CourseCard key={course.id} course={course} onToggleWatched={() => {}} />
        ))}
        {/* Contoh kursus yang belum dibeli */}
        <div className="min-w-[250px] flex-shrink-0 bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm opacity-60">
            <div className="h-32 bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/5/300/200)` }} />
            <div className="p-3 space-y-2">
                <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">Data Science</span>
                </div>
                <div className="font-medium leading-snug">Data Science 101</div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">by Alex Morgan</span>
                    <Button size="sm" variant="outline">Beli Kursus</Button>
                </div>
            </div>
        </div>
      </div>
    </div>
);

const TasksView = () => (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
        <h3 className="text-xl font-bold mb-4">Tasks</h3>
        <p className="text-sm text-slate-500 mb-4">Ini adalah tempat untuk mengerjakan kursus Anda. Ini adalah shortcut dari bagian 'Your Lesson' di dashboard.</p>
        <div className="space-y-4">
            {DEMO_COURSES.filter(c => c.progress > 0 && c.progress < 100).map(course => (
                <Card key={course.id}>
                    <CardHeader>
                        <CardTitle className="text-base">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Progress: {course.progress}%</p>
                                <div className="w-64 h-2 bg-slate-200 rounded-full mt-1">
                                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${course.progress}%` }}></div>
                                </div>
                            </div>
                            <Button>Lanjutkan Belajar</Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

const GroupsView = () => (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
        <h3 className="text-xl font-bold mb-4">Groups</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2"><MessageSquare className="w-5 h-5" /> UI/UX Design Enthusiasts</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600">Diskusi tentang tren terbaru, tools, dan portfolio review.</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-slate-500">1.2k Members</span>
                      <Button variant="outline">Join Group</Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2"><MessageSquare className="w-5 h-5" /> React Developers Club</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600">Berbagi pengetahuan tentang React, Next.js, dan ekosistemnya.</p>
                     <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-slate-500">874 Members</span>
                      <Button variant="outline">Join Group</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);


export default function LearningDashboard() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("ALL");
  const [courses, setCourses] = useState<Course[]>(DEMO_COURSES);
  const [followed, setFollowed] = useState<Record<number, boolean>>({});
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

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

  const handlePlayCourse = (course: Course) => {
    setSelectedCourse(course);
    setActiveView('course-detail');
  };
  
  const renderView = () => {
    switch (activeView) {
      case 'inbox':
        return <PlaceholderView title="Inbox" />;
      case 'lessons':
        return <LessonsView />;
      case 'tasks':
        return <TasksView />;
      case 'groups':
        return <GroupsView />;
      case 'course-detail':
        return selectedCourse ? <CourseDetailView course={selectedCourse} onBack={() => setActiveView('dashboard')} /> : <PlaceholderView title="Course Detail" />;
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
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
              <button className="p-2.5 rounded-xl bg-white border border-slate-200" aria-label="Notifications"><Icon.Bell className="w-4 h-4"/></button>
              <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-2 py-1">
                <Avatar name="Jason Ranti" size={28} />
                <div className="text-sm hidden sm:block">Jason Ranti</div>
              </div>
            </div>

            <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-2xl p-6 text-white shadow-sm">
              <div className="text-sm opacity-90">ONLINE COURSE</div>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Sharpen Your Skills with Professional Online Courses</h2>
              <div className="mt-4 flex items-center gap-3">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button className="px-4 py-2 rounded-xl bg-white text-slate-900 font-medium">Join Now</button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Beli Koin</AlertDialogTitle>
                      <AlertDialogDescription>
                        Pilih jumlah koin yang ingin Anda beli untuk melanjutkan.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { amount: 100, price: 'Rp 15.000' },
                        { amount: 250, price: 'Rp 35.000' },
                        { amount: 500, price: 'Rp 65.000' },
                        { amount: 1000, price: 'Rp 120.000' },
                      ].map(item => (
                        <div key={item.amount} className="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                          <Diamond className="text-blue-500 mr-3" />
                          <div>
                            <div className="font-semibold">{item.amount} Koin</div>
                            <div className="text-xs text-slate-500">{item.price}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 mt-4">Metode Pembayaran</h4>
                      <RadioGroup defaultValue="bca-va" className="space-y-2">
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="bca-va" id="bca-va" />
                              <Label htmlFor="bca-va" className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> BCA Virtual Account</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="gopay" id="gopay" />
                              <Label htmlFor="gopay" className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> GoPay</Label>
                          </div>
                           <div className="flex items-center space-x-2">
                              <RadioGroupItem value="new" id="new" />
                              <Label htmlFor="new" className="flex items-center gap-2"><PlusCircle className="w-4 h-4" /> Tambah Metode Baru</Label>
                          </div>
                      </RadioGroup>
                    </div>

                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction>Lanjutkan ke Pembayaran</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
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
                <button className="text-sm text-indigo-600" onClick={() => setActiveView('lessons')}>See all</button>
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
                          <button onClick={() => handlePlayCourse(c)} className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs inline-flex items-center gap-2"><Icon.Play className="w-3.5 h-3.5"/>Play</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50">
      <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[240px_1fr_320px] gap-6 p-4">
        {/* Sidebar */}
        <aside className="hidden md:flex bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4 flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white grid place-items-center font-bold">C</div>
            <div className="font-semibold">Coursue</div>
          </div>
          <nav className="text-sm space-y-1">
            <button onClick={() => setActiveView('dashboard')} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left", activeView === 'dashboard' ? "bg-slate-900 text-white" : "hover:bg-slate-50")}><Icon.Home className="w-4 h-4"/>Dashboard</button>
            <button onClick={() => setActiveView('inbox')} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left", activeView === 'inbox' ? "bg-slate-900 text-white" : "hover:bg-slate-50")}><Icon.Inbox className="w-4 h-4"/>Inbox</button>
            <button onClick={() => setActiveView('lessons')} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left", activeView === 'lessons' ? "bg-slate-900 text-white" : "hover:bg-slate-50")}><Book className="w-4 h-4"/>Lesson</button>
            <button onClick={() => setActiveView('tasks')} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left", activeView === 'tasks' ? "bg-slate-900 text-white" : "hover:bg-slate-50")}><ClipboardList className="w-4 h-4"/>Task</button>
            <button onClick={() => setActiveView('groups')} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left", activeView === 'groups' ? "bg-slate-900 text-white" : "hover:bg-slate-50")}><MessageSquare className="w-4 h-4"/>Group</button>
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
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 w-full text-left">Setting</button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-rose-50 text-rose-700 w-full text-left"><Icon.Logout className="w-4 h-4"/>Logout</button>
          </div>
        </aside>

        {/* Konten utama */}
        <main>
          {renderView()}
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
            <h3 className="text-lg font-semibold mb-3">Activity</h3>
            <ActivityChart />
          </section>

          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Your mentor</h3>
              <button className="text-sm text-indigo-600">See all</button>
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

    