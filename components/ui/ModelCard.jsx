"use client";

export default function ModelCard({ name, hp, engine, zero60, price }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-transparent p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-red-900/40 hover:shadow-2xl hover:shadow-red-900/10">
      <div className="absolute -inset-x-4 -top-20 h-40 bg-gradient-to-b from-red-600/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
          Porsche
        </p>
        <h3 className="text-xl font-bold leading-tight">{name}</h3>
        <div className="mt-6 space-y-2">
          <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
            <span className="text-xs text-zinc-500">Power</span>
            <span className="text-lg font-bold text-red-500">{hp}</span>
          </div>
          <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
            <span className="text-xs text-zinc-500">Engine</span>
            <span className="text-sm font-medium">{engine}</span>
          </div>
          <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
            <span className="text-xs text-zinc-500">0-60</span>
            <span className="text-sm font-medium">{zero60}</span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-xs text-zinc-500">From</span>
            <span className="text-base font-bold">{price}</span>
          </div>
        </div>
        <button
          type="button"
          className="mt-8 w-full rounded-full border border-white/15 py-2.5 text-[10px] font-bold uppercase tracking-widest opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-white hover:text-black"
        >
          Explore
        </button>
      </div>
    </div>
  );
}
