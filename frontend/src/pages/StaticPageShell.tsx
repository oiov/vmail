import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function StaticPageShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-28 text-zinc-200 md:px-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-white">{title}</h1>
        <Link
          to="/"
          className="text-sm text-[#96d8a8] hover:underline"
        >
          ← Back to inbox
        </Link>
      </div>
      <div className="rounded-xl border border-[#38453c] bg-[#242c27] p-6 text-sm leading-7 text-zinc-200 md:p-8">
        {children}
      </div>
    </main>
  );
}
