"use client";

export default function Footer({ subtitle = "911 GT3 RS Experience" }) {
  return (
    <footer className="border-t border-white/5 px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-6">
          <p className="text-sm font-semibold tracking-[0.35em]">PORSCHE</p>
          <div className="hidden h-4 w-px bg-white/10 md:block" />
          <p className="hidden text-xs text-zinc-600 md:block">{subtitle}</p>
        </div>
        <p className="text-center text-xs text-zinc-600">
          Fan-made experience. Not affiliated with Porsche AG.
        </p>
        <p className="text-xs text-zinc-600">
          &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
