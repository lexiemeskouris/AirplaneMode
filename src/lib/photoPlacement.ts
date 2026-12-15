import type { Activity, Place } from "@/data/itineraries";
import type { Photo } from "@/data/photos";

/**
 * Puts each camera-roll photo under the day (or section) it was taken on,
 * judged by its caption. A caption that names one of the day's places wins
 * outright; otherwise the day sharing the most telling words gets it, with
 * words that turn up on every day ("dinner", "walk") counting for little.
 * A photo that fits no day, or two days equally, stays in the strip at the
 * bottom of the page, so nothing is ever dropped.
 */

export type Block = { title: string; activities?: Activity[] | undefined; places?: Place[] | undefined; note?: string | undefined };

const STOP = new Set(
  "the and with for from then that this into over your you are was were our out off its it's one two three four five six seven eight nine ten first last next back via all any per own not but just also very more most some what when where which who here there have has had get got before after while just only still about around under above along each every other again inside outside front".split(
    " ",
  ),
);

/** Capitalised but generic: "Rockefeller Center" and "World Trade Center" are not the same place. */
const GENERIC = new Set(
  "center centre college manor chapel hall park street court plaza square bridge museum market house church palace tower river road beach hotel cafe restaurant coffee garden gardens city bay hill lake mountain trail station gallery bar pub castle cathedral island new old great royal north south east west".split(
    " ",
  ),
);

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function words(s: string) {
  return fold(s)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3 && !STOP.has(w))
    .map((w) => w.replace(/(ies|es|s)$/, (m) => (m === "ies" ? "y" : "")));
}

/** Place names short enough to show up in a caption, e.g. "Ganbara". */
function placeNames(b: Block) {
  return [...(b.activities ?? []).flatMap((a) => a.places ?? []), ...(b.places ?? [])]
    .map((p) => fold(p.name).replace(/^the /, ""))
    .filter((n) => n.length > 3);
}

function blockText(b: Block) {
  return [
    b.title,
    b.note ?? "",
    ...(b.activities ?? []).flatMap((a) => [a.description, ...(a.places ?? []).map((p) => `${p.name} ${p.note ?? ""}`)]),
    ...(b.places ?? []).map((p) => `${p.name} ${p.note ?? ""}`),
  ].join(" ");
}

export function placePhotos(photos: Photo[], blocks: Block[]) {
  const per: Photo[][] = blocks.map(() => []);
  const rest: Photo[] = [];
  const sets = blocks.map((b) => new Set(words(blockText(b))));
  const names = blocks.map(placeNames);
  const df = new Map<string, number>();
  for (const s of sets) for (const w of s) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w: string) => Math.log((blocks.length + 1) / (df.get(w) ?? blocks.length));

  for (const photo of photos) {
    const cap = photo.caption ?? "";
    const capFold = fold(cap);
    // Proper nouns ("Ganbara", "Chefchaouen") say where; plain words
    // ("pizza", "pool") barely do, so they count for a quarter.
    const proper = new Set(
      words(
        cap
          .split(/\s+/)
          .slice(1)
          .filter((w) => /^[A-ZÀ-Þ]/.test(w))
          .join(" "),
      ).filter((w) => !GENERIC.has(w)),
    );
    const capWords = [...new Set(words(cap))];
    const scores = blocks.map((_, bi) => {
      const named = names[bi]!.some((n) => capFold.includes(n)) ? 10 : 0;
      return (
        named +
        capWords.reduce((sum, w) => sum + (sets[bi]!.has(w) ? idf(w) * (proper.has(w) ? 1 : 0.25) : 0), 0)
      );
    });
    const sorted = [...scores].sort((a, b) => b - a);
    const best = sorted[0] ?? 0;
    const second = sorted[1] ?? 0;
    const bi = scores.indexOf(best);
    // With one day on the page there is nothing to confuse it with, so one
    // shared proper noun ("Trinity") is enough.
    const min = blocks.filter((b) => b.title).length <= 1 ? 0.5 : 1;
    if (!cap || best < min || best < second * 2) rest.push(photo);
    else per[bi]!.push(photo);
  }
  return { per, rest };
}
