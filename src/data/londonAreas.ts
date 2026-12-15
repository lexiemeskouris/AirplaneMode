/**
 * London's neighbourhoods, in the order a page lists them, each under the
 * part of town it sits in. The recommendations and the days both sort by
 * these, so a place and a day in the same area land under the same heading.
 */

export const REGIONS = ["Central", "West", "North", "East", "South"] as const;
export type Region = (typeof REGIONS)[number];

export const AREAS = {
  "Westminster and St James's": "Central",
  Mayfair: "Central",
  Marylebone: "Central",
  Fitzrovia: "Central",
  Soho: "Central",
  "Covent Garden": "Central",
  Bloomsbury: "Central",
  "Holborn and Fleet Street": "Central",
  Clerkenwell: "Central",
  "King's Cross": "Central",
  "The City": "Central",
  "Notting Hill": "West",
  "Little Venice and Maida Vale": "West",
  Bayswater: "West",
  Kensington: "West",
  "South Kensington": "West",
  Knightsbridge: "West",
  Chelsea: "West",
  Fulham: "West",
  Hammersmith: "West",
  "Richmond and Twickenham": "West",
  "St John's Wood": "North",
  "Primrose Hill": "North",
  Camden: "North",
  "Kentish Town": "North",
  Hampstead: "North",
  Highgate: "North",
  Islington: "North",
  "Stoke Newington": "North",
  Shoreditch: "East",
  "Spitalfields and Brick Lane": "East",
  "Bethnal Green and Columbia Road": "East",
  Hackney: "East",
  Dalston: "East",
  Whitechapel: "East",
  "Wapping and Limehouse": "East",
  Walthamstow: "East",
  "South Bank": "South",
  "Borough and Bermondsey": "South",
  "Vauxhall and Battersea": "South",
  Clapham: "South",
  Brixton: "South",
  Peckham: "South",
  Greenwich: "South",
  "Wimbledon and Southfields": "South",
} as const satisfies Record<string, Region>;

export type Area = keyof typeof AREAS;

export const regionOf = (a: Area): Region => AREAS[a];

/** Sort key: region first, then the order above. */
export const areaRank = (a: Area) => Object.keys(AREAS).indexOf(a);
