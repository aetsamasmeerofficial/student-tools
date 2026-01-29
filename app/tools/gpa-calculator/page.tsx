"use client";

import { useMemo, useState } from "react";

type Course = {
  name: string;
  grade: string; // A, A-, B+ etc
  credits: number;
};

const gradeToPoints: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  F: 0.0,
};

const gradeOptions = Object.keys(gradeToPoints);

export default function GPACalculatorPage() {
  const [courses, setCourses] = useState<Course[]>([
    { name: "Course 1", grade: "A", credits: 3 },
    { name: "Course 2", grade: "B+", credits: 3 },
    { name: "Course 3", grade: "A-", credits: 2 },
    { name: "Course 4", grade: "C", credits: 2 },
  ]);

  const { totalCredits, totalPoints, gpa } = useMemo(() => {
    let creditsSum = 0;
    let pointsSum = 0;

    for (const c of courses) {
      const credits = Number.isFinite(c.credits) ? c.credits : 0;
      const pts = gradeToPoints[c.grade] ?? 0;
      creditsSum += credits;
      pointsSum += pts * credits;
    }

    const result = creditsSum > 0 ? pointsSum / creditsSum : 0;
    return {
      totalCredits: creditsSum,
      totalPoints: pointsSum,
      gpa: result,
    };
  }, [courses]);

  function updateCourse(index: number, patch: Partial<Course>) {
    setCourses((prev) =>
      prev.map((c, i) => (i === index ? { ...c, ...patch } : c))
    );
  }

  function addCourse() {
    setCourses((prev) => [
      ...prev,
      { name: `Course ${prev.length + 1}`, grade: "A", credits: 3 },
    ]);
  }

  function removeCourse(index: number) {
    setCourses((prev) => prev.filter((_, i) => i !== index));
  }

  function reset() {
    setCourses([
      { name: "Course 1", grade: "A", credits: 3 },
      { name: "Course 2", grade: "B+", credits: 3 },
      { name: "Course 3", grade: "A-", credits: 2 },
      { name: "Course 4", grade: "C", credits: 2 },
    ]);
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-4xl font-bold text-center">GPA Calculator</h1>
        <p className="mt-4 text-center text-gray-600">
          Enter your courses, select grade letters, and credits. This calculator
          uses a standard 4.0 scale.
        </p>

        <div className="mt-10 rounded-2xl border p-6">
          <div className="grid gap-4">
            {courses.map((c, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center rounded-xl border p-4"
              >
                <div className="md:col-span-6">
                  <label className="text-xs text-gray-500">Course name</label>
                  <input
                    value={c.name}
                    onChange={(e) =>
                      updateCourse(idx, { name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border px-3 py-2"
                    placeholder="e.g., Calculus"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="text-xs text-gray-500">Grade</label>
                  <select
                    value={c.grade}
                    onChange={(e) => updateCourse(idx, { grade: e.target.value })}
                    className="mt-1 w-full rounded-lg border px-3 py-2"
                  >
                    {gradeOptions.map((g) => (
                      <option key={g} value={g}>
                        {g} ({gradeToPoints[g].toFixed(1)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs text-gray-500">Credits</label>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={c.credits}
                    onChange={(e) =>
                      updateCourse(idx, { credits: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border px-3 py-2"
                  />
                </div>

                <div className="md:col-span-1 flex md:justify-end">
                  <button
                    onClick={() => removeCourse(idx)}
                    className="text-sm rounded-lg border px-3 py-2 hover:bg-gray-50"
                    aria-label="Remove course"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={addCourse}
              className="rounded-lg bg-black text-white px-4 py-2 text-sm"
            >
              + Add Course
            </button>
            <button
              onClick={reset}
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
            >
              Reset
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border p-5">
              <p className="text-sm text-gray-500">Total Credits</p>
              <p className="mt-1 text-2xl font-semibold">{totalCredits}</p>
            </div>
            <div className="rounded-xl border p-5">
              <p className="text-sm text-gray-500">Total Points</p>
              <p className="mt-1 text-2xl font-semibold">
                {totalPoints.toFixed(2)}
              </p>
            </div>
            <div className="rounded-xl border p-5">
              <p className="text-sm text-gray-500">Your GPA</p>
              <p className="mt-1 text-3xl font-bold">{gpa.toFixed(2)}</p>
            </div>
          </div>

          {/* Ad placeholder (later) */}
          <div className="mt-8 rounded-xl border bg-gray-50 p-6 text-center text-sm text-gray-500">
            Ad space (Google AdSense) will go here later.
          </div>
        </div>
      </section>
    </main>
  );
}
