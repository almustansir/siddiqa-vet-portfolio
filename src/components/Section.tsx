import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children?: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="min-h-screen border-b bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-4xl font-bold">{title}</h2>

        {children}
      </div>
    </section>
  );
}
