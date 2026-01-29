import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Tools & Study Guides | Learn Smarter Every Day",
  description:
    "Free student tools, calculators, and study guides to help you learn smarter, score higher, and manage your academic life efficiently.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Smart Tools & Guides for Students
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Free calculators, practical study guides, and productivity tools
          designed to help students perform better every day.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/tools"
            className="rounded-lg bg-black text-white px-6 py-3 font-medium hover:bg-gray-800"
          >
            Explore Tools
          </Link>

          <Link
            href="/blog"
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
          >
            Study Guides
          </Link>
        </div>
      </section>

      {/* TOOLS SECTION */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold text-center">
            Student Tools & Calculators
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Simple, fast, and accurate tools built for students.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Link
              href="/tools/gpa-calculator"
              className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition block"
            >
              <h3 className="text-xl font-semibold">GPA Calculator</h3>
              <p className="mt-2 text-gray-600">
                Calculate your GPA easily using a clear and accurate system.
              </p>
            </Link>

            <Link
              href="/tools/study-planner"
              className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition block"
            >
              <h3 className="text-xl font-semibold">Study Planner</h3>
              <p className="mt-2 text-gray-600">
                Plan your daily and weekly study schedule efficiently.
              </p>
            </Link>

            <Link
              href="/tools/budget-tool"
              className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition block"
            >
              <h3 className="text-xl font-semibold">Budget Tool</h3>
              <p className="mt-2 text-gray-600">
                Manage student expenses and track monthly spending.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* GUIDES SECTION */}
      <section>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold text-center">
            Study Guides & Resources
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Clear, practical guides written for real students.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/blog/how-to-calculate-gpa"
              className="rounded-xl border p-6 hover:bg-gray-50 transition block"
            >
              <h3 className="text-xl font-semibold">
                How to Calculate GPA (Step by Step)
              </h3>
              <p className="mt-2 text-gray-600">
                Learn GPA calculation with examples and tips.
              </p>
            </Link>

            <Link
              href="/blog/how-to-study-effectively-for-exams"
              className="rounded-xl border p-6 hover:bg-gray-50 transition block"
            >
              <h3 className="text-xl font-semibold">
                How to Study Effectively for Exams
              </h3>
              <p className="mt-2 text-gray-600">
                Proven study techniques to improve focus and results.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
