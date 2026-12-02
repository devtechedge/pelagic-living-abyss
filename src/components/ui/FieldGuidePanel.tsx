"use client";
import { useAppStore } from "@/lib/store";
import { FIELD_GUIDE, GUIDE_BY_ID } from "@/lib/fieldGuide";

export function FieldGuidePanel() {
  const selectedId = useAppStore((s) => s.selectedId);
  const setSelectedId = useAppStore((s) => s.setSelectedId);
  const markObjective = useAppStore((s) => s.markObjective);
  const open = useAppStore((s) => s.fieldGuideOpen);
  const setOpen = useAppStore((s) => s.setFieldGuideOpen);
  if (!open) return null;
  const selected = selectedId ? GUIDE_BY_ID[selectedId] : null;
  const choose = (id: string) => {
    setSelectedId(id);
    if (id === "vent") markObjective("vent");
    if (id === "station") markObjective("station");
    if (["jellyfish","siphonophore","leviathan","tube-worms","shrimp","coral-garden"].includes(id)) markObjective("specimen");
  };
  return (
    <div className="panel absolute right-4 md:right-5 top-20 md:top-24 bottom-24 md:bottom-5 w-[calc(100%-2rem)] md:w-80 rounded-xl overflow-hidden flex flex-col max-h-[60vh] md:max-h-none">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)]">
        <p className="label">Field guide</p>
        <button className="text-[var(--muted)] text-xs hover:text-[var(--text)]" onClick={() => setOpen(false)}>Close</button>
      </div>
      <div className="overflow-auto p-3 flex-1">
        {selected ? (
          <div className="mb-3 rounded-lg border border-[var(--line-strong)] bg-white/[0.03] p-3">
            <p className="label text-[var(--cyan)]">{selected.category}{selected.fictional ? " / speculative" : ""}</p>
            <h3 className="text-lg font-semibold mt-1">{selected.name}</h3>
            <p className="text-xs text-[var(--muted)] mt-1">{selected.depth} · {selected.habitat}</p>
            <p className="text-sm leading-6 mt-3 text-[#c7dce6]">{selected.description}</p>
            <p className="text-sm leading-6 mt-3 text-[var(--muted)]"><span className="text-[var(--amber)]">Fact:</span> {selected.fact}</p>
            <button className="mt-3 text-xs text-[var(--cyan)] hover:underline" onClick={() => setSelectedId(null)}>Back to list</button>
          </div>
        ) : (
          <p className="text-xs text-[var(--muted)] px-1 pb-2">Select an object in the scene or choose an entry below.</p>
        )}
        <div className="space-y-1">
          {FIELD_GUIDE.map((e) => (
            <button key={e.id} data-testid={`guide-${e.id}`}
              onClick={() => choose(e.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedId===e.id?"bg-[rgba(116,220,224,0.12)] text-[var(--text)]":"hover:bg-white/[0.04] text-[#b8ccd6]"}`}>
              <span className="block">{e.name}</span>
              <span className="block text-[11px] text-[var(--muted)]">{e.depth}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
