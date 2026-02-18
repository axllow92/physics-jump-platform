import React from "react";

export function LessonText({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-gray-900 rounded-2xl p-6 shadow-lg mb-6">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="text-gray-300 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
      <div className="text-gray-200">{children}</div>
    </div>
  );
}
