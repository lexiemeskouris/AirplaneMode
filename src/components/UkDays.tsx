import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { getGuide } from "@/data/guides";
import { getItinerary } from "@/data/itineraries";
import { REGIONS, areaRank, regionOf, type Area } from "@/data/londonAreas";
import { sectionId } from "@/lib/anchors";

type Card = {
  title: string;
  blurb: string;
  /** Guide page to open, and the day on it when it is one of several. */
  to: { kind: "rec" | "trip"; slug: string; hash?: string | undefined } | { kind: "url"; href: string };
};

const guideCard = (slug: string, title?: string, hash?: string): Card => {
  const g = getGuide(slug);
  return { title: title ?? g?.title ?? slug, blurb: g?.summary ?? "", to: { kind: "rec", slug, hash } };
};

const tripCard = (slug: string, title: string): Card => ({
  title,
  blurb: getItinerary(slug)?.summary ?? "",
  to: { kind: "trip", slug },
});

/** Out of London, there and back in a day. */
const dayTrips = (): Card[] => [
  guideCard("cambridge"),
  guideCard("whitstable"),
  guideCard("cotswolds"),
  {
    title: "Stonehenge and Bath",
    blurb: "Both in one day, which is what makes it worth it.",
    to: { kind: "rec", slug: "united-kingdom", hash: sectionId("Day trip: Stonehenge and Bath") },
  },
  {
    title: "Winchester",
    blurb: "No page yet. The day is on TikTok.",
    to: { kind: "url", href: "https://www.tiktok.com/@lexiemesko/video/7708742254759890190" },
  },
];

/** Further than a day trip. */
const weekends = (): Card[] => [tripCard("edinburgh", "Edinburgh and Glasgow"), tripCard("cardiff", "Cardiff")];

function CardLink({ c, meta }: { c: Card; meta?: string }) {
  const inner = (
    <>
      {meta && <span className="text-[0.65rem] font-extrabold uppercase tracking-wide text-muted-foreground">{meta}</span>}
      <span className="block font-display text-lg font-extrabold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
        {c.title}
      </span>
      <span className="mt-1 block text-sm leading-snug text-muted-foreground">{c.blurb}</span>
    </>
  );
  const cls = "group block rounded-2xl border border-border bg-card px-4 py-3 transition-shadow hover:shadow-lg";
  if (c.to.kind === "url")
    return (
      <a href={c.to.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return c.to.kind === "trip" ? (
    <Link to="/itineraries/$slug" params={{ slug: c.to.slug }} className={cls}>
      {inner}
    </Link>
  ) : (
    <Link to="/recommendations/$slug" params={{ slug: c.to.slug }} {...(c.to.hash ? { hash: c.to.hash } : {})} className={cls}>
      {inner}
    </Link>
  );
}

/** The London days, by part of town, beside the trips out of London. */
export function UkDays() {
  const [mode, setMode] = useState<"london" | "trips">("london");
  const london = getGuide("london");
  const days = (london?.sections ?? [])
    .filter((s) => s.activities?.length && s.area)
    .map((s) => ({
      area: s.area as Area,
      card: {
        title: s.title,
        blurb: s.blurb ?? s.note ?? "",
        to: { kind: "rec" as const, slug: "london", hash: sectionId(s.title) },
      },
    }))
    .sort((a, b) => areaRank(a.area) - areaRank(b.area));

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">Pick a day</h2>
      <div className="mt-3 inline-flex rounded-full border border-border bg-card p-1 text-xs font-bold">
        {(
          [
            ["london", "In London, by area"],
            ["trips", "Day trips and weekends"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            aria-pressed={mode === k}
            className={
              mode === k
                ? "rounded-full bg-brand-pink px-3 py-1 text-foreground"
                : "rounded-full px-3 py-1 text-muted-foreground hover:text-foreground"
            }
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "london" ? (
        <div className="mt-5 space-y-6">
          {REGIONS.map((region) => {
            const here = days.filter((d) => regionOf(d.area) === region);
            if (!here.length) return null;
            return (
              <div key={region}>
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                  {region} London
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {here.map((d) => (
                    <CardLink key={d.card.title} c={d.card} meta={d.area} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 space-y-6">
          <div>
            <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
              Day trips from London
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {dayTrips().map((c) => (
                <CardLink key={c.title} c={c} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
              A weekend or longer
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {weekends().map((c) => (
                <CardLink key={c.title} c={c} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
