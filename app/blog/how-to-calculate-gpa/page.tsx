import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Calculate GPA (Step by Step) | Student Blog",
  description:
    "Learn how to calculate GPA step by step with examples. Simple explanation for students, plus common mistakes to avoid.",
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "How to Calculate GPA (Step by Step)",
    description:
      "A simple guide with the GPA formula, a worked example, and mistakes to avoid.",
    author: { "@type": "Person", name: "Student Tools" },
    datePublished: "2026-01-29",
    dateModified: "2026-01-29",
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-6 py-14">
        <Link href="/blog" className="text-sm text-gray-600 hover:underline">
          ← Back to Blog
        </Link>

        <header className="mt-6">
          <h1 className="text-4xl font-bold leading-tight">
            How to Calculate GPA (Step by Step)
          </h1>
          <p className="mt-4 text-gray-600">
            A simple guide with the GPA formula, a worked example, and mistakes
            to avoid.
          </p>
        </header>

        <section className="mt-10 space-y-10">
          <div>
            <h2 className="text-2xl font-semibold">What is GPA?</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              GPA (Grade Point Average) is a number that summarizes your overall
              academic performance using your grades and (often) your course
              credits.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">GPA Formula</h2>
            <div className="mt-4 rounded-xl border bg-gray-50 p-5">
              <p className="font-medium">Weighted GPA =</p>
              <p className="mt-2 text-gray-700">
                (Sum of (Grade Points × Credits)) ÷ (Sum of Credits)
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Step-by-Step Example</h2>
            <div className="mt-4 rounded-xl border p-5">
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Course A: A (4.0) × 3 credits = 12.0</li>
                <li>Course B: B (3.0) × 3 credits = 9.0</li>
                <li>Course C: A- (3.7) × 2 credits = 7.4</li>
                <li>Course D: C (2.0) × 2 credits = 4.0</li>
              </ul>

              <p className="mt-4 text-gray-700">
                Total points = 12.0 + 9.0 + 7.4 + 4.0 = <b>32.4</b>
              </p>
              <p className="mt-2 text-gray-700">
                Total credits = 3 + 3 + 2 + 2 = <b>10</b>
              </p>
              <p className="mt-3 font-semibold">GPA = 32.4 ÷ 10 = 3.24</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Common Mistakes</h2>
            <ul className="mt-3 list-disc pl-6 text-gray-700 space-y-2">
              <li>Forgetting to multiply grade points by credits.</li>
              <li>Using percentages directly without converting to points.</li>
              <li>Mixing GPA scales (4.0 vs 5.0) without converting.</li>
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
