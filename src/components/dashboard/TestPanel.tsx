'use client';
import { DEMO_COURSES } from "@/lib/data";
import { filterCourses, computeStats } from "@/lib/course-utils";

function runUnitTests() {
  const results: { name: string; pass: boolean; detail?: string }[] = [];
  const test = (name: string, fn: () => boolean) => {
    try {
      results.push({ name, pass: fn() });
    } catch (e: any) {
      results.push({ name, pass: false, detail: String(e) });
    }
  };

  test("filterCourses by query 'optimizing' returns id=2", () => {
    const out = filterCourses(DEMO_COURSES, "optimizing", "ALL");
    return out.length === 1 && out[0].id === 2;
  });

  test("filterCourses by tag 'Branding' returns id=3 only", () => {
    const out = filterCourses(DEMO_COURSES, "", "Branding");
    return out.length === 1 && out[0].id === 3;
  });

  test("computeStats totals/watched/avg", () => {
    const s = computeStats(DEMO_COURSES);
    return s.total === 4 && s.watched === 1 && typeof s.progressAvg === "number";
  });

  test("globalThis.invoke is a function (no-op)", () => typeof (globalThis as any).invoke === "function");

  return results;
}

export const TestPanel = () => {
  const tests = runUnitTests();
  const passed = tests.filter((t) => t.pass).length;
  return (
    <div className="mt-4 border border-slate-200 rounded-xl p-3 bg-slate-50">
      <div className="text-sm font-semibold mb-2">Unit Tests</div>
      <div className="text-xs text-slate-600 mb-2">{passed}/{tests.length} passed</div>
      <ul className="text-xs space-y-1">
        {tests.map((t, i) => (
          <li key={i} className={t.pass ? "text-emerald-700" : "text-rose-700"}>
            {t.pass ? "✔" : "✖"} {t.name} {t.detail && <span className="text-slate-500">— {t.detail}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};
