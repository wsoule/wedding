import type { CSSProperties } from "react";

const at = (s: number) => ({ "--at": `${s}s` }) as CSSProperties;

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="pt-10 pb-8 text-center">
      <p className="rise mb-3 text-[0.7rem] tracking-[0.3em] text-moss-soft" style={at(0.05)}>
        05 · 22 · 2027
      </p>
      <h1 className="rise text-[2.9rem]" style={at(0.2)}>
        {title}
      </h1>
      {intro && (
        <p className="rise mx-auto mt-3 max-w-[30ch] text-moss-soft" style={at(0.35)}>
          {intro}
        </p>
      )}
    </header>
  );
}

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-14 mb-5 scroll-mt-24 text-center text-[2rem] text-fern-dark">
      {children}
    </h2>
  );
}
