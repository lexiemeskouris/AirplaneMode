import type { Itinerary } from "@/data/itineraries";

/**
 * The questions friends actually ask: where did you stay, how long did you
 * give each place, and how did you get between them. One box, near the top,
 * so nobody has to read eight days of plan to find out.
 *
 * A multi-stop trip gets the route table. A one-base trip just gets where it
 * was based, shown properly rather than as a chip.
 */
export function TripAtAGlance({ it }: { it: Itinerary }) {
  const route = it.route ?? [];
  const stays = it.stayedIn ?? [];
  if (route.length === 0 && stays.length === 0) return null;

  return (
    <section className="mt-6 max-w-3xl overflow-hidden rounded-3xl border border-border bg-card">
      <h2 className="border-b border-border bg-secondary/60 px-5 py-3 font-display text-lg font-extrabold tracking-tight text-foreground">
        Trip at a glance
      </h2>

      {route.length > 0 ? (
        <ol>
          {route.map((leg, i) => (
            <li
              key={`${leg.stop}-${i}`}
              className="grid grid-cols-[1.75rem_1fr] gap-x-3 border-b border-border px-5 py-4 last:border-0 sm:grid-cols-[1.75rem_10rem_1fr]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground font-display text-sm font-extrabold text-background">
                {i + 1}
              </span>
              <div>
                <p className="font-bold leading-snug text-foreground">{leg.stop}</p>
                <p className="text-sm font-semibold text-primary">
                  {leg.dayTrip
                    ? "Day trip"
                    : leg.nights
                      ? `${leg.nights} ${leg.nights === 1 ? "night" : "nights"}`
                      : ""}
                </p>
              </div>
              <dl className="col-span-2 mt-2 grid grid-cols-[7.25rem_1fr] gap-x-3 gap-y-1 text-sm sm:col-span-1 sm:mt-0">
                {leg.via && (
                  <>
                    <dt className="font-semibold text-muted-foreground">
                      {i === 0 ? "Got there" : "From last stop"}
                    </dt>
                    <dd className="text-foreground">{leg.via}</dd>
                  </>
                )}
                {leg.stayed && (
                  <>
                    <dt className="font-semibold text-muted-foreground">Stayed</dt>
                    <dd className="text-foreground">
                      <span className="font-bold">{leg.stayed.name}</span>
                      {leg.stayed.area && (
                        <span className="text-muted-foreground"> &middot; {leg.stayed.area}</span>
                      )}
                    </dd>
                  </>
                )}
                {leg.note && (
                  <>
                    <dt className="font-semibold text-muted-foreground">Good to know</dt>
                    <dd className="text-foreground/90">{leg.note}</dd>
                  </>
                )}
              </dl>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="divide-y divide-border">
          {stays.map((s) => (
            <li key={`${s.city ?? ""}${s.area}${s.name ?? ""}`} className="px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Where I stayed{s.city ? ` in ${s.city}` : ""}
              </p>
              <p className="mt-1 text-foreground">
                {s.name && <span className="font-bold">{s.name}</span>}
                {s.name && " · "}
                <span className={s.name ? "text-muted-foreground" : "font-bold"}>{s.area}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
