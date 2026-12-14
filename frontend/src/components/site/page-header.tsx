import type { ReactNode } from "react";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--ink)] text-[#f6efe3]">
      <div
        aria-hidden
        className="absolute -right-24 -top-32 -z-10 size-[26rem] rounded-full bg-[#d5622f]/25 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <h1 className="font-display rise text-[clamp(3rem,9vw,7rem)] font-light leading-[0.95] tracking-tight">
          {title}
        </h1>
        {children && (
          <div className="rise mt-6 max-w-xl text-lg leading-relaxed text-[#e9dcc4]" style={{ animationDelay: "0.12s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
