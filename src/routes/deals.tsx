import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DEAL_KINDS, deals, type DealKind } from "@/data/deals";

const DESCRIPTION =
  "Tours I have booked and would book again, with my partner links and any discount they come with. Search by place or filter by type of tour.";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Tour Deals - AirplaneMode" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Tour Deals - AirplaneMode" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DealsPage,
});

const fold = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function DealsPage() {
  const [kind, setKind] = useState<DealKind | "All">("All");
  const [q, setQ] = useState("");
  const kinds = DEAL_KINDS.filter((k) => deals.some((d) => d.kind === k));
  const shown = deals
    .filter((d) => kind === "All" || d.kind === kind)
    .filter((d) => {
      const query = fold(q.trim());
      return !query || fold(`${d.city} ${d.country} ${d.short} ${d.kind} ${d.operator}`).includes(query);
    })
    .sort((a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city));

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="font-display text-5xl font-extrabold leading-tight tracking-tight text-foreground md:text-7xl">
        Tour deals,
        <span className="block text-primary">from trips I have taken.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90">
        These are partner links for tours in places I have been. Booking through
        them supports the site at no extra cost to you, and where a link comes
        with a discount, it is listed on the tour.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a city or country"
          aria-label="Search tours by place"
          className="w-full rounded-full border border-border bg-card px-4 py-2 text-sm sm:w-64"
        />
        {(["All", ...kinds] as const).map((k) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={
              kind === k
                ? "rounded-full bg-foreground px-3 py-1.5 text-xs font-bold text-background"
                : "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            }
          >
            {k}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10">
        {shown.map((d) => (
          <li key={d.url + d.city} className="flex">
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              title={[`${d.operator}: ${d.tour}`, d.discount, d.mention].filter(Boolean).join("\n")}
              className="flex w-full flex-col rounded-xl border border-border bg-card px-2.5 py-2 leading-tight transition-colors hover:border-primary"
            >
              <span className="text-[0.55rem] font-bold uppercase tracking-wide text-muted-foreground">
                {d.country}
              </span>
              <span className="break-words text-sm font-extrabold text-foreground [hyphens:auto]">{d.city}</span>
              <span className="text-xs font-semibold text-primary">{d.short}</span>
              {(d.discount || d.mention) && (
                <span className="mt-1 text-[0.6rem] font-bold leading-snug text-accent">
                  {d.discount ?? d.mention}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-6 text-muted-foreground">No tours match that yet.</p>}
    </div>
  );
}
