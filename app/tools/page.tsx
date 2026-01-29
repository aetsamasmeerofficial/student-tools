import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Student Tools | Calculators & Productivity",
  description:
    "Free student tools: GPA calculator, study planner, and more. Simple and fast tools designed for students.",
};

const tools = [
  {
    href: "/tools/gpa-calculator",
    title: "GPA Calculator",
    desc: "Calculate GPA with grade points and credits.",
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-4xl font-bold text-center">Student Tools</h1>
        <p className="mt-4 text-center text-gray-600">
          Free calculators and practical tools built for students.
        </p>

        <div className="mt-12 grid gap-6">
          {tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="block rounded-xl border p-6 hover:bg-gray-50"
            >
              <h2 className="text-2xl font-semibold">{t.title}</h2>
              <p className="mt-2 text-gray-600">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
