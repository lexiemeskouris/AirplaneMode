import { useMemo, useState } from "react";
import { ROAST_WEIGHTS, roasts, type Roast, type RoastScores } from "@/data/roasts";
import { mapsSearch } from "@/data/itineraries";
import { photosFor, type Photo } from "@/data/photos";
import { placeLinkClass } from "@/lib/places";
import { Lightbox } from "@/components/Lightbox";
import { PhotoStrip } from "@/components/PhotoStrip";

type SortKey = "score" | keyof RoastScores;

/** Short names for the breakdown, where "Beef or chicken" will not fit. */
const SHORT: Record<keyof RoastScores, string> = {
  meat: "Meat",
  greens: "Greens",
  potatoes: "Potatoes",
  roastVeg: "Roast veg",
  yorkshire: "Yorkie",
  gravy: "Gravy",
  sides: "Sides",
  pudding: "Pudding",
  portion: "Portion",
  vibe: "Vibe",
};

/**
 * Roast photos live in the sunday-roasts photo folder, captioned "Pub, Area."
 * Match them back to their pub by that caption. Anything that matches no pub
 * was eaten but never scored.
 */
function usePhotos() {
  return useMemo(() => {
    const byPub = new Map<string, Photo[]>();
    const unscored: Photo[] = [];
    for (const photo of photosFor("sunday-roasts")) {
      const roast = roasts.find((r) => photo.caption?.startsWith(`${r.pub}, `));
      if (!roast) {
        unscored.push(photo);
        continue;
      }
      byPub.set(roast.pub, [...(byPub.get(roast.pub) ?? []), photo]);
    }
    return { byPub, unscored };
  }, []);
}

function scoreTone(score: number) {
  if (score >= 4.5) return "bg-brand-yellow text-foreground";
  if (score >= 4) return "bg-brand-yellow/40 text-foreground";
  if (score >= 3.5) return "bg-secondary text-foreground";
  return "bg-muted text-muted-foreground";
}

function mapsLink(roast: Roast) {
  return mapsSearch(roast.pub, `${roast.area}, England`);
}

/** Five pips for one category. Zero means the pub did not offer it. */
function Pips({ value, active }: { value: number; active: boolean }) {
  if (value === 0) {
    return (
      <span className="flex h-1.5 items-center text-[10px] font-semibold leading-none text-muted-foreground/60">
        n/a
      </span>
    );
  }
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 flex-1 rounded-full ${
            n <= value ? (active ? "bg-primary" : "bg-brand-indigo/70") : "bg-border"
          }`}
        />
      ))}
    </span>
  );
}

function Breakdown({
  roast,
  sortBy,
  stacked = false,
}: {
  roast: Roast;
  sortBy: SortKey;
  /** One category per row, label beside the pips: for the narrow podium cards. */
  stacked?: boolean;
}) {
  if (stacked) {
    return (
      <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5">
        {ROAST_WEIGHTS.map((c) => (
          <div key={c.key} className="contents">
            <dt
              className={`text-xs font-semibold ${
                sortBy === c.key ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {SHORT[c.key]}
            </dt>
            <dd>
              <Pips value={roast.scores[c.key]} active={sortBy === c.key} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className="grid grid-cols-5 gap-x-3 gap-y-2.5">
      {ROAST_WEIGHTS.map((c) => (
        <div key={c.key} className="min-w-0">
          <dt
            className={`truncate text-[11px] font-semibold ${
              sortBy === c.key ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {SHORT[c.key]}
          </dt>
          <dd className="mt-1">
            <Pips value={roast.scores[c.key]} active={sortBy === c.key} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Thumb({
  photos,
  rank,
  onOpen,
  className,
}: {
  photos: Photo[] | undefined;
  rank: number;
  onOpen: () => void;
  className: string;
}) {
  if (!photos?.length) {
    return (
      <div
        className={`flex items-center justify-center bg-secondary font-display text-2xl font-extrabold text-muted-foreground/50 ${className}`}
      >
        {rank}
      </div>
    );
  }
  return (
    <button type="button" onClick={onOpen} className={`relative cursor-zoom-in ${className}`}>
      <img src={photos[0]!.src} alt={photos[0]!.alt} loading="lazy" className="h-full w-full object-cover" />
      {photos.length > 1 && (
        <span className="absolute bottom-1.5 right-1.5 rounded-full bg-foreground/80 px-2 py-0.5 text-[10px] font-bold text-background">
          +{photos.length - 1}
        </span>
      )}
    </button>
  );
}

export function RoastTable({ notes = [] }: { notes?: string[] }) {
  const { byPub, unscored } = usePhotos();
  const [sortBy, setSortBy] = useState<SortKey>("score");
  const [area, setArea] = useState<string | null>(null);
  const [opened, setOpened] = useState<{ photos: Photo[]; index: number } | null>(null);

  // Rank is always the overall position, so a filtered view still says where
  // a pub really sits.
  const overall = useMemo(() => [...roasts].sort((a, b) => b.score - a.score), []);
  const rankOf = (r: Roast) => overall.indexOf(r) + 1;

  const areas = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of roasts) counts.set(r.area, (counts.get(r.area) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const shown = useMemo(() => {
    const list = overall.filter((r) => !area || r.area === area);
    if (sortBy === "score") return list;
    // Pubs that did not offer the thing go last, not first.
    return [...list].sort(
      (a, b) =>
        (b.scores[sortBy] || -1) - (a.scores[sortBy] || -1) || b.score - a.score,
    );
  }, [overall, area, sortBy]);

  const podium = sortBy === "score" && !area ? shown.slice(0, 3) : [];
  const rest = shown.slice(podium.length);
  const open = (pub: string) => {
    const photos = byPub.get(pub);
    if (photos?.length) setOpened({ photos, index: 0 });
  };

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors ${
      active
        ? "bg-foreground text-background"
        : "bg-card text-foreground/80 ring-1 ring-border hover:bg-secondary"
    }`;

  return (
    <div>
      {/* The top three, big, with their photos. Only for the full ranking. */}
      {podium.length > 0 && (
        <ol className="grid gap-4 md:grid-cols-3">
          {podium.map((roast, i) => (
            <li
              key={roast.pub}
              className={`flex flex-col overflow-hidden rounded-3xl border bg-card ${
                i === 0 ? "border-brand-yellow ring-2 ring-brand-yellow/60" : "border-border"
              }`}
            >
              <div className="relative">
                <Thumb
                  photos={byPub.get(roast.pub)}
                  rank={i + 1}
                  onOpen={() => open(roast.pub)}
                  className="block aspect-[4/3] w-full overflow-hidden"
                />
                <span className="pointer-events-none absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-foreground font-display text-lg font-extrabold text-background">
                  {i + 1}
                </span>
                <span
                  className={`pointer-events-none absolute right-3 top-3 rounded-full px-3 py-1 font-display text-lg font-extrabold tabular-nums ${scoreTone(roast.score)}`}
                >
                  {roast.score.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <p className="font-display text-xl font-extrabold leading-tight tracking-tight">
                  <a href={mapsLink(roast)} target="_blank" rel="noopener noreferrer" className={placeLinkClass}>
                    {roast.pub}
                  </a>
                </p>
                <p className="mt-0.5 text-sm font-semibold text-muted-foreground">{roast.area}</p>
                <p className="mt-3 flex-1 leading-relaxed text-foreground/90">{roast.comment}</p>
                <div className="mt-4 border-t border-border pt-4">
                  <div className="md:hidden">
                    <Breakdown roast={roast} sortBy={sortBy} />
                  </div>
                  <div className="hidden md:block">
                    <Breakdown roast={roast} sortBy={sortBy} stacked />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Rank by any one category, and narrow to an area. */}
      <div className={`${podium.length ? "mt-10" : ""} space-y-3`}>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Rank by</p>
          <div className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
            <button type="button" className={chip(sortBy === "score")} onClick={() => setSortBy("score")}>
              Overall
            </button>
            {ROAST_WEIGHTS.map((c) => (
              <button
                key={c.key}
                type="button"
                className={chip(sortBy === c.key)}
                onClick={() => setSortBy(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Area</p>
          <div className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
            <button type="button" className={chip(area === null)} onClick={() => setArea(null)}>
              Everywhere
            </button>
            {areas.map(([name, count]) => (
              <button
                key={name}
                type="button"
                className={chip(area === name)}
                onClick={() => setArea(area === name ? null : name)}
              >
                {name} <span className="font-semibold opacity-60">{count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Everyone else: one card per pub, photo, verdict and the full breakdown. */}
      <ol className="mt-6 space-y-3">
        {rest.map((roast) => {
          const rank = rankOf(roast);
          return (
            <li
              key={roast.pub}
              className="grid grid-cols-[5.5rem_1fr] gap-4 rounded-2xl border border-border bg-card p-3 sm:grid-cols-[8rem_1fr] sm:p-4"
            >
              <Thumb
                photos={byPub.get(roast.pub)}
                rank={rank}
                onOpen={() => open(roast.pub)}
                className="block aspect-square w-full overflow-hidden rounded-xl"
              />
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold leading-snug text-foreground">
                      <span className="mr-1.5 font-display font-extrabold tabular-nums text-primary">
                        {rank}
                      </span>
                      <a
                        href={mapsLink(roast)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={placeLinkClass}
                      >
                        {roast.pub}
                      </a>
                    </p>
                    <p className="text-sm font-semibold text-muted-foreground">{roast.area}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 font-display text-base font-extrabold tabular-nums ${scoreTone(roast.score)}`}
                  >
                    {roast.score.toFixed(2)}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{roast.comment}</p>
                <div className="mt-3 hidden sm:block">
                  <Breakdown roast={roast} sortBy={sortBy} />
                </div>
              </div>
              {/* On a phone the breakdown takes the full card width. */}
              <div className="col-span-2 sm:hidden">
                <Breakdown roast={roast} sortBy={sortBy} />
              </div>
            </li>
          );
        })}
      </ol>

      {/* The rules, once, at the bottom rather than ahead of the good bit. */}
      <section className="mt-10 rounded-3xl border border-border bg-card px-6 py-6">
        <h3 className="font-display text-xl font-extrabold tracking-tight text-foreground">
          How it's scored
        </h3>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          {ROAST_WEIGHTS.map((c, i) => (
            <span
              key={c.key}
              style={{ width: `${c.weight}%` }}
              className={i === 0 ? "bg-primary" : i % 2 ? "bg-brand-indigo/70" : "bg-brand-indigo/40"}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {ROAST_WEIGHTS.map((c) => (
            <li key={c.key}>
              <span className="font-semibold text-foreground">{c.label}</span> {c.weight}%
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </section>

      {unscored.length > 0 && <PhotoStrip photos={unscored} title="Eaten, never scored" />}

      <Lightbox
        key={opened?.photos[0]?.src ?? "closed"}
        photos={opened?.photos ?? []}
        index={opened?.index ?? null}
        onClose={() => setOpened(null)}
      />
    </div>
  );
}
