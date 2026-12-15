import { useMemo, useState } from "react";
import { mapsSearch } from "@/data/itineraries";
import { areaRank, regionOf, type Area } from "@/data/londonAreas";
import { londonRecs, type LondonRec, type RecKind } from "@/data/london";
import { bullet, placeLinkClass } from "@/lib/places";

type Tab = {
  key: string;
  label: string;
  kinds: RecKind[];
  /** The second way to sort, besides by area. */
  by?: { label: string; of: (r: LondonRec) => string };
};

const TABS: Tab[] = [
  { key: "restaurants", label: "Restaurants", kinds: ["restaurant"], by: { label: "Cuisine", of: (r) => r.cuisine ?? "Other" } },
  { key: "museums", label: "Museums", kinds: ["museum"], by: { label: "Type", of: (r) => r.type ?? "Other" } },
  { key: "cafes", label: "Cafes and bakeries", kinds: ["cafe"], by: { label: "Type", of: (r) => r.type ?? "Cafe" } },
  { key: "bars", label: "Bars and pubs", kinds: ["bar"], by: { label: "Type", of: (r) => r.type ?? "Bar" } },
  { key: "sights", label: "Sights and parks", kinds: ["sight"] },
  { key: "shops", label: "Shopping", kinds: ["shop"], by: { label: "Type", of: (r) => r.type ?? "Shop" } },
];

export const recHref = (r: LondonRec) =>
  r.url ??
  (r.cid ? `https://maps.google.com/?cid=${r.cid}` : mapsSearch(r.name, r.near ?? "London"));

/** Every London recommendation in one place, sorted by area or by cuisine. */
export function LondonDirectory() {
  const [tabKey, setTabKey] = useState("restaurants");
  const [sort, setSort] = useState<"area" | "other">("area");
  const tab = TABS.find((t) => t.key === tabKey)!;
  const mode = tab.by ? sort : "area";

  const recs = useMemo(
    () => londonRecs.filter((r) => tab.kinds.includes(r.kind)).sort((a, b) => a.name.localeCompare(b.name)),
    [tab],
  );

  const groups = useMemo(() => {
    if (mode === "other" && tab.by) {
      const m = new Map<string, LondonRec[]>();
      for (const r of recs) {
        const k = tab.by.of(r);
        m.set(k, [...(m.get(k) ?? []), r]);
      }
      return [...m.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([title, items]) => ({ region: undefined, title, items }));
    }
    const m = new Map<Area | undefined, LondonRec[]>();
    for (const r of recs) m.set(r.area, [...(m.get(r.area) ?? []), r]);
    return [...m.entries()]
      .sort(([a], [b]) => (a ? areaRank(a) : 999) - (b ? areaRank(b) : 999))
      .map(([area, items]) => ({
        region: area ? regionOf(area) : undefined,
        title: area ?? "All over London",
        items,
      }));
  }, [recs, mode, tab]);

  return (
    <section id="recommendations" className="mt-10 scroll-mt-24">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
        Every recommendation
      </h2>
      <p className="mt-1 text-muted-foreground">
        Pick a list, then sort it by neighbourhood or by {tab.by ? tab.by.label.toLowerCase() : "neighbourhood"}.
      </p>

      <div role="tablist" aria-label="Recommendation type" className="mt-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={t.key === tabKey}
            onClick={() => setTabKey(t.key)}
            className={
              t.key === tabKey
                ? "rounded-full bg-foreground px-3 py-1.5 text-xs font-bold text-background"
                : "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab.by && (
        <div className="mt-3 inline-flex rounded-full border border-border bg-card p-1 text-xs font-bold">
          {(["area", "other"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              aria-pressed={sort === s}
              className={
                sort === s
                  ? "rounded-full bg-brand-pink px-3 py-1 text-foreground"
                  : "rounded-full px-3 py-1 text-muted-foreground hover:text-foreground"
              }
            >
              By {s === "area" ? "area" : tab.by!.label.toLowerCase()}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-4">
        {groups.map((g, gi) => {
          const newRegion = mode === "area" && g.region !== groups[gi - 1]?.region;
          return (
            <div key={g.title}>
              {newRegion && (
                <h3 className="mb-2 mt-6 text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                  {g.region ? `${g.region} London` : "Elsewhere"}
                </h3>
              )}
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="border-b border-border bg-secondary/60 px-5 py-2.5">
                  <h4 className="font-display text-lg font-extrabold tracking-tight text-foreground">{g.title}</h4>
                </div>
                <ul className="grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-2">
                  {g.items.map((r) => (
                    <li key={`${r.name}-${r.cid ?? ""}`} className="leading-snug">
                      <a href={recHref(r)} target="_blank" rel="noopener noreferrer" className={placeLinkClass}>
                        {r.name}
                      </a>
                      <span className="block text-sm text-muted-foreground">
                        {[mode === "area" ? tab.by?.of(r) : r.area, r.note && bullet(r.note)]
                          .filter(Boolean)
                          .join(". ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

