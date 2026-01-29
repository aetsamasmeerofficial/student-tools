import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Study Effectively for Exams | Student Blog",
  description:
    "Learn proven study techniques to improve focus, memory, and exam performance. Practical tips, mistakes to avoid, and a simple study plan.",
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "How to Study Effectively for Exams",
    description:
      "A practical guide to study smarter: focus, memory, revision, and a simple plan you can follow daily.",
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
            How to Study Effectively for Exams
          </h1>
          <p className="mt-4 text-gray-600">
            A practical guide to study smarter: focus, memory, revision, and a
            simple plan you can follow daily.
          </p>
        </header>

        <section className="mt-10 space-y-10">
          <div>
            <h2 className="text-2xl font-semibold">1) Study with a clear plan</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Don’t “study randomly.” Decide what chapters/topics you will cover
              each day. A clear plan reduces stress and improves consistency.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">2) Use active recall</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Instead of re-reading notes, close the notes and test yourself.
              This is one of the fastest ways to build real memory.
            </p>
            <ul className="mt-3 list-disc pl-6 text-gray-700 space-y-2">
              <li>Practice questions</li>
              <li>Flashcards</li>
              <li>Explain the topic out loud</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">3) Use spaced repetition</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Review the same topic multiple times over days instead of one long
              session. This improves long-term memory.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">4) Study in focused blocks</h2>
            <div className="mt-4 rounded-xl border bg-gray-50 p-5">
              <p className="font-medium">Simple focus method:</p>
              <p className="mt-2 text-gray-700">
                25 minutes study → 5 minutes break → repeat 3–4 times → longer
                break
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Common mistakes to avoid</h2>
            <ul className="mt-3 list-disc pl-6 text-gray-700 space-y-2">
              <li>Studying without testing yourself</li>
              <li>Studying with phone notifications on</li>
              <li>All-night studying before the exam</li>
              <li>Not reviewing weak topics early</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Simple 7-day study plan</h2>
            <div className="mt-4 rounded-xl border p-5">
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Day 1–2: Learn + notes (focus on understanding)</li>
                <li>Day 3–4: Practice questions + fix weak points</li>
                <li>Day 5: Past papers / mock test</li>
                <li>Day 6: Review mistakes + quick revision</li>
                <li>Day 7: Light review + rest + sleep early</li>
              </ul>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
