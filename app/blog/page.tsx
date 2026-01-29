import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Student Blog | Study Tips, Guides & Tools",
  description:
    "Helpful study tips, student guides, calculators, and productivity articles to help students learn smarter every day.",
};

const posts = [
  {
    slug: "how-to-calculate-gpa",
    title: "How to Calculate GPA (Step by Step)",
    description:
      "Learn how to calculate GPA easily with examples and simple explanations.",
  },
  {
    slug: "how-to-study-effectively-for-exams",
    title: "How to Study Effectively for Exams",
    description:
      "Proven study techniques to improve focus, memory, and exam performance.",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center">Student Blog</h1>
        <p className="mt-4 text-center text-gray-600">
          Practical study tips, guides, and tools written for students.
        </p>

        <div className="mt-12 grid gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border p-6 hover:bg-gray-50"
            >
              <h2 className="text-2xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-gray-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
