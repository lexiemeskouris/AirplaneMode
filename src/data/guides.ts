import roastCover from "@/assets/sunday-roasts.jpg";
import type { Activity, Place } from "./itineraries";
import kilimanjaro from "@/assets/kilimanjaro.jpg";
import barcelona from "@/assets/barcelona.jpg";
import miami from "@/assets/miami.jpg";
import reykjavik from "@/assets/reykjavik.jpg";
import bordeaux from "@/assets/bordeaux.jpg";
import nice from "@/assets/nice.jpg";
import charleston from "@/assets/charleston.jpg";
import dover from "@/assets/dover.jpg";
import london from "@/assets/london.jpg";
import newYork from "@/assets/new-york.jpg";
import cambridge from "@/assets/cambridge.jpg";
import cotswolds from "@/assets/cotswolds.jpg";
import whitstable from "@/assets/whitstable.jpg";
import winchester from "@/assets/winchester.jpg";
import oxford from "@/assets/oxford.jpg";

/**
 * A city I have opinions about but no itinerary for. Same links and the same
 * tiles as an itinerary, without pretending there is a plan: no days, no
 * duration, no season, because none of those are true of a list.
 */
export type GuideSection = {
  title: string;
  /** Lead-in line for the section. */
  note?: string;
  places?: Place[];
  /** Lines that are not a place you can pin on a map. */
  items?: string[];
  /**
   * A timed route through the city, for a place where the useful unit is a
   * day rather than a list. Rendered exactly like an itinerary's day.
   */
  activities?: Activity[];
  /** Renders as a warning rather than a recommendation. */
  avoid?: boolean;
  /** A TikTok of this particular thing, linked under the section's heading. */
  tiktok?: string | import("@/components/PhotoStrip").TikTok[];
  /**
   * Folder in src/assets/photos to pull this section's own photos from. Only
   * for a section that is really its own place, like a day trip.
   */
  photoKey?: string;
  /** London neighbourhood a day belongs to, for sorting days by area. */
  area?: import("./londonAreas").Area;
  /** One line on the day, for its card on the United Kingdom page. */
  blurb?: string;
};

export type Guide = {
  slug: string;
  title: string;
  destination: string;
  country: string;
  /** Optional: a page can go up before a photo for it exists. */
  cover?: string;
  /** Where the pin goes on the A-Z map. */
  coords: { lat: number; lon: number };
  summary: string;
  teaser: string;
  tags: string[];
  /**
   * Tile chip. "RECS" for a list of places; something else when the page is
   * mostly advice, which "RECS" would undersell.
   */
  label?: string;
  /** Practical things to know before you go, e.g. cash only. */
  notes?: string[];
  /** A TikTok for the city as a whole, linked from the top of the page. */
  tiktok?: string | import("@/components/PhotoStrip").TikTok[];
  /**
   * Slug of the page this sits under. A child is reached from its parent's
   * tiles rather than from the feed, which keeps one trip to one tile.
   */
  parent?: string;
  /** Keep out of the A-Z as well, for a page that is not a destination. */
  hideFromIndex?: boolean;
  /** Render the Sunday roast spreadsheet on this page. */
  roastTable?: boolean;
  /** Render the sortable London recommendations on this page. */
  londonDirectory?: boolean;
  /** Render the London days and day trips picker on this page. */
  ukDays?: boolean;
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "kilimanjaro",
    title: "Climbing Kilimanjaro",
    destination: "Kilimanjaro",
    country: "Tanzania",
    coords: { lat: -3.0674, lon: 37.3556 },
    cover: kilimanjaro,
    label: "GUIDE",
    summary:
      "Eight days on the Northern Lemosho route, and everything worth knowing before you book it.",
    teaser:
      "No day-by-day plan here, just the practical stuff. Which route we picked and why, what to buy before you go, what goes in the medical kit, and the small decisions that made the biggest difference on the mountain.",
    tags: ["Northern Lemosho", "Gore-Tex", "Diamox"],
    notes: [
      "Bring more cash than you normally would, in USD, and enough for the whole trip. Service and bank access are patchy, and card machines often will not connect.",
      "Start Diamox the day before you land. Moshi and Arusha sit at around 6,000 feet, and it cannot help you once you are already sick.",
    ],
    sections: [
      {
        title: "The trek",
        places: [
          { name: "Monkey Adventures", near: "Moshi, Tanzania" },
          { name: "Mount Kilimanjaro", near: "Tanzania" },
        ],
        items: [
          "We did the 8-day Northern Lemosho route with Monkey Adventures. They were great.",
          "A team of three guides, one cook and sixteen porters. They are amazing and really take care of you, especially on summit day.",
          "It is longer than what most people do, but we wanted to give ourselves the best possible shot at acclimatising.",
          "It is also a newer, quieter route. On days three to six we were the only group at the campsite. It is one of the longest because it literally circles the mountain, and you get a great view of Nairobi from one of the campsites.",
          "There are shorter routes, the shortest being five days, and some where you sleep in ranger or tea houses. Those are more crowded and harder, because you climb vertically at a much faster pace.",
          "We hiked at the tail end of rainy season, so it rained on days one, two, part of three, and seven. Kilimanjaro is unpredictable, so be prepared whatever time of year you go. It has its own climate zones.",
          "Some days were easier than expected and some were harder.",
          "The food was solid. Three meals a day, some really good and some bad. Breakfast was almost always the highlight.",
        ],
      },
      {
        title: "Tipping",
        items: [
          "A real cost on top of the trek itself, and worth budgeting for separately.",
          "Each company posts its recommended amounts, generally per person, per position, per day.",
        ],
      },
      {
        title: "Packing and gear",
        items: [
          "If you do not already have hiking gear, this is an expensive trip to REI.",
          "Invest in Goretex. Rain trousers, rain jacket, backpack. It can rain almost every day, and if you are not in Goretex then either you or all of your things will get wet. If your backpack is not Goretex, put a dry bag inside it.",
          "Prioritise layering. The weather varies through the day and you start hiking early, so you go from three layers to something thin.",
          "Bring extra layers in case the ones you are wearing get wet.",
          "It gets freezing at night regardless of altitude. Rent the warmest sleeping bag, and bring your warmest gloves in multiple layers, plus hats, warmers, a balaclava and wool socks.",
          "Rent the hiking poles. It would not have been possible without them, especially going downhill.",
          "Bring a bladder for your backpack so you can drink without stopping, and a second water bottle, because the bladder freezes on summit day. Something light and plastic, not a Hydro Flask - they are too heavy.",
          "A quick-dry towel, for wiping things down and as a makeshift pillow.",
          "Wipes, wipes, wipes, and hand sanitiser. You will need to pee, or worse, while hiking.",
        ],
      },
      {
        title: "Medication",
        items: [
          "Talk to a doctor before you go. What follows is what I took and what worked for me, not medical advice.",
          "Bring anything and everything you think you might need. The guides carry oxygen, but taking care of yourself is on you.",
          "What I brought: Advil, Tylenol, a steroid pack, malaria pills, a Z-Pak, Cipro, Diamox, nausea medication, plasters, my daily medication, instant cold packs, a callous and blister cushion, itch cream, Benadryl and an ace bandage.",
          "I definitely went overboard, and almost all of it was used by me or my friends. Everything except the ace bandage. I was called a walking pharmacy.",
          "Diamox is the altitude sickness medication. Altitude sickness does not discriminate, no matter what training you have done. Some of the people in the best cardio and hiking shape got it worst.",
          "For headaches, reach for Tylenol first.",
          "Malaria tablets do not make you as sick as you think. Take them with food.",
          "There are some bugs on the mountain, but only at the beginning and the end of the hike.",
          "Bring both Tylenol and Advil. You may need to max out both if you get a headache, because the hike is extremely dehydrating and altitude makes it worse.",
          "Tums, Pepto and Imodium for nausea, a bad stomach or diarrhoea. Someone in the group will need them.",
          "The general symptoms of altitude sickness are headache, diarrhoea and nausea. Be prepared for those and you will be golden.",
        ],
      },
      {
        title: "Where we stayed",
        places: [{ name: "Chanya Lodge", near: "Moshi, Tanzania" }],
        items: [
          "We stayed at Chanya Lodge before and after the hike, and they stored our luggage while we were on the mountain.",
          "Make sure wherever you stay has air conditioning, mosquito nets and good showers. Nothing will feel as good as that first shower.",
          "It is outside 'central' Moshi, in quotes because Moshi is more of a small town, but it is nice. We ate all of our meals there before and after the hike.",
          "It was much busier after the hike in June, when the busy season on the mountain picks up.",
        ],
      },
      {
        title: "Training",
        items: [
          "There is an array of options. The best thing is altitude training, but you can only really do that in the month before.",
          "Strengthen your legs as much as you can and work on your breathing. I used an altitude mask at the gym. I looked like an idiot but I think it helped.",
          "Work your arms and back too, for the backpack and the poles. Carrying a pack uphill for eight hours a day is a bitch.",
        ],
      },
      {
        title: "Everything else",
        items: [
          "Bring things to entertain yourself. A book, cards, a journal, headphones. There is a lot of downtime and not everyone likes to talk nonstop.",
          "Not all solar chargers are created equal. Invest in a strong power bank with multiple ports.",
          "It is very cold at night, so sleep with anything you do not want to die or freeze inside your sleeping bag.",
          "Things die at the peak, so bring something extra charged, or a disposable or film camera. It was below 0F on our summit day.",
          "The private toilet and the thicker mattress were the best money we spent. The campsite toilets are holes in the ground, so if you skip the private toilet, bring your own toilet paper.",
        ],
      },
    ],
  },
  {
    slug: "barcelona",
    title: "Barcelona Recommendations",
    destination: "Barcelona",
    country: "Spain",
    coords: { lat: 41.3874, lon: 2.1686 },
    cover: barcelona,
    summary:
      "Montserrat, the Bunkers at sunset, the Gaudí worth queuing for, and two places to eat.",
    teaser:
      "What to see and where to eat in Barcelona, with no plan attached. Take the bits you want.",
    tags: ["Gaudí", "La Boqueria", "Montserrat"],
    sections: [
      {
        title: "Do",
        places: [
          {
            name: "Montserrat",
            near: "Catalonia, Spain",
            note: "For the monastery and the mountain hiking.",
          },
          { name: "Bunkers del Carmel", note: "Hike up and bring drinks for sunset." },
          { name: "La Boqueria Market" },
          { name: "Montjuïc", note: "Take the cable car up." },
          { name: "Sagrada Família" },
        ],
      },
      {
        title: "Gaudí",
        places: [
          { name: "Park Güell" },
          { name: "Gaudí House Museum", note: "Inside Park Güell." },
          { name: "Casa Batlló" },
        ],
      },
      {
        title: "Food",
        places: [{ name: "Berbena" }, { name: "Bar Cañete" }],
      },
    ],
  },
  {
    slug: "miami",
    title: "Miami Recommendations",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/photo/7709423830405500173",
        label: "The Miami list on TikTok",
      },
    ],
    destination: "Miami",
    country: "United States",
    coords: { lat: 25.7617, lon: -80.1918 },
    cover: miami,
    summary:
      "Where to eat, where it turns into a club, and the order we did it in over three nights.",
    teaser:
      "Miami was mostly about the nights, plus one long Sunday lunch. Late dinners, restaurants that turn into clubs, and the order we actually did them in.",
    tags: ["Sunday Funday", "Los Fuegos", "South Beach"],
    sections: [
      {
        title: "Go out",
        places: [
          { name: "Marion", note: "Turns into a club, like Bagatelle or Maison Close." },
          { name: "Baoli" },
          { name: "Mila" },
          { name: "LIV", near: "Miami Beach, FL" },
        ],
      },
      {
        title: "Eat",
        places: [
          {
            name: "Kiki on the River",
            note: "Greek, on the Miami River. Go for Sunday Fun Day, and book it.",
          },
          { name: "Los Fuegos", note: "Then drinks at Living Room after." },
          { name: "Living Room" },
          { name: "La Leggenda Pizzeria" },
        ],
      },
      {
        title: "How we sequenced it",
        items: [
          "La Leggenda Pizzeria on the first night, at leisure.",
          "Marion at 22:30.",
          "Los Fuegos at 22:30, then Living Room for drinks after.",
        ],
      },
      {
        title: "Skip",
        avoid: true,
        places: [
          {
            name: "Versace Mansion",
            near: "Miami Beach, FL",
            note: "We went for dinner. You can skip it completely",
          },
        ],
      },
    ],
  },
  {
    slug: "reykjavik",
    title: "Four Days in Iceland",
    destination: "Reykjavík",
    country: "Iceland",
    coords: { lat: 64.1466, lon: -21.9426 },
    cover: reykjavik,
    label: "4 DAYS",
    summary:
      "A long weekend in March out of Reykjavík: the South Coast, the Golden Circle and the Blue Lagoon on the way to the airport.",
    teaser:
      "Overnight from New York, land at dawn, and base yourself in Reykjavík. One day on the South Coast, one on the Golden Circle, and the Blue Lagoon on the last morning so you go straight from it to your flight. Then everywhere we ate, with Rök the one to book if you only get one dinner.",
    tags: ["Golden Circle", "Blue Lagoon", "Rok"],
    notes: [
      "Northern Lights tours get cancelled for weather a lot. Ours was cancelled three nights in a row. Book one with free cancellation for your first night, so it can roll to the next night if it is called off. GetYourGuide refunded ours in full.",
      "We stayed in an Airbnb on Einholt, right across the street from Hotel Klettur. Most day tours will collect you from a hotel, so staying near one makes pickups easy.",
    ],
    sections: [
      {
        title: "Arrival: Land at Dawn, Then Reykjavík",
        activities: [
          {
            time: "06:15",
            description:
              "Land at Keflavík on the overnight Icelandair flight from JFK. A friend flew in the night before and picked up the rental car, which made the morning easy.",
            places: [{ name: "Keflavík International Airport", near: "Iceland" }],
          },
          {
            description: "Breakfast at The Laundromat.",
            places: [
              {
                name: "The Laundromat Cafe",
                near: "Reykjavík, Iceland",
                note: "Great brunch, cool coffee shop vibes.",
              },
            ],
          },
          {
            description: "Explore Reykjavík on foot, up to Hallgrímskirkja.",
            places: [{ name: "Hallgrímskirkja", near: "Reykjavík, Iceland" }],
          },
          {
            description: "Soup at Svarta Kaffið.",
            places: [{ name: "Svarta Kaffið", near: "Reykjavík, Iceland" }],
          },
          {
            time: "22:00",
            description: "Northern Lights tour. Ours was cancelled for weather.",
          },
        ],
      },
      {
        title: "Day One: The South Coast",
        activities: [
          {
            time: "08:45",
            description: "Meet at Reykjavík Terminal for a South Coast day tour.",
            places: [{ name: "BSÍ Bus Terminal", near: "Reykjavík, Iceland" }],
          },
          {
            description: "Skógafoss. Walk right up to the bottom and get soaked in the spray.",
            places: [{ name: "Skógafoss", near: "Iceland" }],
          },
          {
            description:
              "We were booked on a glacier snowmobile, but it was cancelled for conditions, so we did ATVs instead: out across the black sand to the Sólheimasandur plane wreck.",
            places: [{ name: "Sólheimasandur Plane Wreck", near: "Iceland" }],
          },
          {
            description: "Dinner at CooCoo's Nest.",
            places: [{ name: "CooCoo's Nest", near: "Reykjavík, Iceland" }],
          },
        ],
      },
      {
        title: "Day Two: The Golden Circle",
        activities: [
          {
            time: "09:00",
            description:
              "Small-group Golden Circle tour with Troll Expeditions, back at 17:00. We were picked up from Hotel Klettur, across the street from our Airbnb.",
            places: [
              { name: "Troll Expeditions", near: "Reykjavík, Iceland" },
              { name: "Hotel Klettur", near: "Reykjavík, Iceland" },
            ],
          },
          {
            description: "Þingvellir, where you walk between two tectonic plates.",
            places: [{ name: "Þingvellir National Park", near: "Iceland" }],
          },
          {
            description: "Geysir, then Gullfoss, which was mostly frozen in March.",
            places: [
              { name: "Geysir", near: "Iceland" },
              { name: "Gullfoss", near: "Iceland" },
            ],
          },
          {
            description:
              "Icelandic horses by the road, tomato soup at a greenhouse farm, and an ice cream farm.",
            places: [{ name: "Friðheimar", near: "Iceland" }],
          },
          {
            time: "22:00",
            description: "Northern Lights tour, cancelled again for weather.",
          },
        ],
      },
      {
        title: "Departure: The Blue Lagoon, Then Home",
        activities: [
          {
            time: "12:00",
            description:
              "The Blue Lagoon, on the Comfort ticket. It sits between Reykjavík and the airport, so do it on the way out.",
            places: [{ name: "Blue Lagoon", near: "Grindavík, Iceland" }],
          },
          {
            time: "14:30",
            description: "Transfer from the Blue Lagoon straight to Keflavík. Book it ahead.",
          },
          {
            time: "17:00",
            description: "Icelandair back to JFK, landing at 19:10.",
            places: [{ name: "Keflavík International Airport", near: "Iceland" }],
          },
        ],
      },
      {
        title: "Where to eat",
        places: [
          {
            name: "Rök",
            note: "The standout. Wide variety of good tapas and a nice restaurant. We had duck, steak, asparagus, bruschetta, risotto and potatoes.",
          },
          { name: "Flatey Pizza", note: "Brick oven pizza. Just don't get the meatballs." },
          {
            name: "Sandholt Bakery",
            note: "We went at least three times. The only place open in the morning. Great pastries, and sandwiches we picked up for a day tour.",
          },
          { name: "Skál", note: "Michelin rated, inside the Hlemmur food hall." },
          { name: "Hlemmur Mathöll" },
          {
            name: "Brauð & Co",
            note: "A croissant pretzel for breakfast before a tour, and it was divine.",
          },
        ],
      },
    ],
  },
  {
    slug: "bordeaux",
    title: "Bordeaux Recommendations",
    destination: "Bordeaux",
    country: "France",
    coords: { lat: 44.8378, lon: -0.5792 },
    cover: bordeaux,
    summary:
      "One vineyard hotel worth the whole trip, a tasting menu in the city, and a day out in Saint-Émilion.",
    teaser:
      "No schedule for this one, just where to stay, where to eat in the city, the town to spend a day in, and the châteaux worth tasting at.",
    tags: ["Caudalie", "Saint-Émilion", "Wine"],
    sections: [
      {
        title: "Stay",
        places: [
          {
            name: "Les Sources de Caudalie",
            note: "Best vineyard. Beautiful hotel, an amazing Michelin-starred restaurant, and bikes you can ride around the property.",
          },
        ],
      },
      {
        title: "In the city",
        places: [
          {
            name: "Berthus",
            note: "Seasonal tasting menu in the city centre. So cute, and tasty.",
          },
        ],
      },
      {
        title: "Day trip",
        places: [
          {
            name: "Saint-Émilion",
            near: "France",
            note: "Adorable town outside Bordeaux with lots of vineyards and historical landmarks. We had brunch, tasted some wines and walked around.",
          },
        ],
      },
      {
        title: "Other tastings and restaurants",
        places: [
          { name: "Château d'Yquem", near: "Sauternes, France" },
          { name: "Château Smith Haut Lafitte" },
          { name: "La Table de Vigne" },
          { name: "Château Troplong Mondot", near: "Saint-Émilion, France" },
          { name: "Château Haut-Bailly" },
        ],
      },
    ],
  },
  {
    slug: "nice",
    title: "Nice Recommendations",
    destination: "Nice",
    country: "France",
    coords: { lat: 43.7102, lon: 7.262 },
    cover: nice,
    summary:
      "Tours worth booking, three restaurants in the old town, and the beach club to spend a day at.",
    teaser:
      "No plan for Nice, just the tours worth taking, where to eat in the old town, and the day trips along the coast.",
    tags: ["Old Nice", "Riviera", "Monaco"],
    sections: [
      {
        title: "Things to do",
        places: [
          {
            name: "La Réserve de la Mala",
            url: "https://www.lareservedelamala.com/",
            note: "Beach club outside Nice. Yachts, restaurants, good vibes.",
          },
        ],
        items: [
          "Wine tour.",
          "Lavender fields tour.",
          "French Riviera day trip.",
          "Walking tour of the old town.",
          "Food tour.",
          "Boat cruise, with or without cocktails or snorkelling.",
          "Electric bike tour.",
          "Train ride through the Alps.",
        ],
      },
      {
        title: "Restaurants",
        places: [
          {
            name: "Carmela",
            url: "https://www.carmela-restaurant.com/",
            note: "Italian, in Old Nice.",
          },
          {
            name: "Marinette",
            url: "http://www.restaurantmarinette.fr/",
            note: "Breakfast, in Old Nice.",
          },
          {
            name: "La Petite Maison",
            url: "https://www.instagram.com/lapetitemaison_nice/?hl=en",
            note: "Mediterranean, in Old Nice. Amazing vibes, ok food.",
          },
        ],
      },
      {
        title: "Where we stayed",
        places: [{ name: "Le Méridien Nice" }],
      },
      {
        title: "Day trips",
        places: [
          { name: "Monaco", near: "France" },
          { name: "Saint-Tropez", near: "France" },
          { name: "Cannes", near: "France" },
        ],
      },
    ],
  },
  {
    slug: "charleston",
    title: "Charleston Recommendations",
    destination: "Charleston",
    country: "United States",
    coords: { lat: 32.7765, lon: -79.9311 },
    cover: charleston,
    summary:
      "The reservations worth chasing, the casual places I went back to, and where to drink.",
    teaser:
      "Charleston sorted by how much effort it takes to get in: the ones you queue or book for, the ones you just walk into, and the bars.",
    tags: ["Chubby Fish", "Lewis Barbecue", "Vintage"],
    sections: [
      {
        title: "Restaurants",
        places: [
          {
            name: "Chubby Fish",
            note: "Seafood, and literally my favourite restaurant. You cannot get a reservation, so be there at opening at 17:00 to put your name down.",
          },
          {
            name: "Chez Nous",
            note: "French. The menu changes every day, so follow their Instagram and pop in if that day looks good. They usually take walk-ins outside.",
          },
          { name: "Maison", note: "French food, and so amazing." },
          {
            name: "The Post House",
            note: "Super cute, over in Mount Pleasant. My favourite brunch in Charleston, in a really cute neighbourhood you can walk around after.",
          },
          {
            name: "The Obstinate Daughter",
            note: "You need a reservation. Get the farro or the Old Danger. If you cannot get one they take walk-ins, so put your name down and walk along the beach.",
          },
          {
            name: "Farfalle",
            note: "Phenomenal pasta and vibes, and the outside seating is so cute. Famous for the whipped ricotta. Across the street from a dope ice cream shop.",
          },
        ],
      },
      {
        title: "Casual",
        places: [
          {
            name: "Cru Cafe",
            note: "The best lowkey restaurant downtown. Get the Asian salad, it's insane.",
          },
          {
            name: "Queen Street Grocery",
            note: "Super casual, mostly crepes and sandwiches, but so good and in a really cute part of Charleston.",
          },
          { name: "Harken Cafe", note: "Coffee shop with a small breakfast menu." },
          { name: "Brown's Court Bakery", note: "I came here almost every morning. Best bakery." },
          {
            name: "Lewis Barbecue",
            note: "My favourite spot, though some people prefer Rodney Scott's.",
          },
          { name: "Rodney Scott's BBQ", note: "The other camp." },
        ],
      },
      {
        title: "Drinks",
        places: [
          { name: "Citrus Club", note: "Rooftop bar overlooking Charleston." },
          { name: "The Cocktail Club", note: "Good drinks, older scene." },
          {
            name: "Vintage Lounge",
            note: "Really dope vibes and drinks. Voted prettiest bar in America, I'm pretty sure.",
          },
          {
            name: "The Royal American",
            note: "Great live music usually. Quintessential Charleston bar.",
          },
          {
            name: "Faculty Lounge",
            note: "A speakeasy, kind of off the beaten path. One of my favourites.",
          },
        ],
      },
    ],
  },
  {
    slug: "dover",
    title: "Dover, Vermont Recommendations",
    destination: "Dover, Vermont",
    country: "United States",
    coords: { lat: 42.96, lon: -72.89 },
    cover: dover,
    summary:
      "Where to eat around Mount Snow in southern Vermont, four hikes graded by effort, and the shops worth a detour.",
    teaser:
      "Dover and West Dover, at the Mount Snow end of southern Vermont. Dive bars and breakfast places, four hikes from beginner to moderately difficult, and a nearby town for a farmers' market.",
    tags: ["Mount Snow", "Vermont", "Hikes"],
    sections: [
      {
        title: "Eat and drink",
        places: [
          { name: "Dover Bar and Grill", near: "Dover, Vermont", note: "Local dive bar." },
          { name: "The Last Chair", near: "West Dover, Vermont" },
          { name: "Valley View Saloon", near: "West Dover, Vermont" },
          { name: "1846 Tavern", near: "West Dover, Vermont" },
          { name: "TC's Family Restaurant", near: "Wilmington, Vermont" },
          { name: "Betsey's Dots of Dover", near: "Dover, Vermont", note: "Breakfast." },
          { name: "Sawmill Bar and Table", near: "West Dover, Vermont", note: "Breakfast." },
          { name: "Snow Republic Brewing", near: "West Dover, Vermont", note: "Brewery." },
        ],
      },
      {
        title: "More, from someone who lived there",
        places: [
          { name: "Sticky Fingers Bakery", near: "Vermont" },
          { name: "American Flatbread", near: "Vermont" },
        ],
      },
      {
        title: "Hikes",
        places: [
          { name: "Crystal Cascade Falls", near: "Vermont", note: "2.1 miles, beginner." },
          { name: "Bucklin Trail", near: "Vermont", note: "7.2 miles, moderately difficult." },
          { name: "Valley Trail", near: "West Dover, Vermont", note: "5 miles, easier." },
          { name: "Haystack Mountain", near: "Wilmington, Vermont", note: "5 miles, medium." },
        ],
      },
      {
        title: "Shops and things",
        places: [
          { name: "Clothespins Consignment Boutique", near: "Vermont" },
          { name: "King Arthur Baking", near: "Norwich, Vermont" },
          { name: "Sheep Shed and Worn", near: "Vermont", note: "Collectible store." },
          { name: "Snow Mountain Market", near: "West Dover, Vermont" },
          {
            name: "Mount Snow",
            near: "West Dover, Vermont",
            note: "They run a summer block party.",
          },
        ],
      },
      {
        title: "Nearby",
        places: [
          {
            name: "Brattleboro",
            near: "Vermont",
            note: "Cute town nearby, with a farmers' market and such.",
          },
        ],
      },
    ],
  },
  {
    slug: "united-kingdom",
    title: "United Kingdom",
    destination: "United Kingdom",
    country: "England",
    coords: { lat: 51.5074, lon: -0.1278 },
    cover: london,

    summary:
      "London itself, day trips out of it, and every Sunday roast I have scored on every category.",
    teaser:
      "I live here, so this is the one I keep adding to. London has its own page, with a day for each neighbourhood and every place I recommend. The day trips have their own, and so do the roasts, because that spreadsheet got out of hand.",
    tags: ["Sunday roast", "London", "Day trips"],
    notes: [
      "Pick a day below, by part of London or by trip out of it.",
    ],
    ukDays: true,
    sections: [
      {
        title: "Day trip: Stonehenge and Bath",
        note: "You can do both in one day, which is what makes this one worth it. Stonehenge on its own is about two hours of your life, and Bath fills the rest.",
        places: [
          {
            name: "Stonehenge",
            near: "Wiltshire, England",
            note: "I took a day trip here and thought it was cool and mysterious. Set your expectations. It is a field with stones in it, but it is still worth seeing.",
          },
          {
            name: "Roman Baths",
            near: "Bath, England",
            note: "The Baths themselves, and a cute town around them. Something to do if you have the extra time in the day.",
          },
          { name: "Bath", near: "England" },
        ],
      },
    ],
  },
  {
    slug: "london",
    parent: "united-kingdom",
    title: "London",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7720479545022860558",
        label: "A Christmas lights walk on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7721766059493051661",
        label: "A Christmas food tour on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7720289843527421198",
        label: "The Box, New York vs London on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7696848555817979150",
        label: "A fall day in north-west London on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7696547333386833166",
        label: "A Soho date night on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7695920681975876877",
        label: "Pole dancing in Soho on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7694986896107261198",
        label: "Rainy days in Hampstead on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7697971501030575373",
        label: "A day in Angel, Islington on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7708490419625069855",
        label: "Dinner at Summer Dumpling on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7699105047107423502",
        label: "Birthday dinner at Fan on TikTok",
      },
    ],
    destination: "London",
    country: "England",
    coords: { lat: 51.5074, lon: -0.1278 },
    cover: london,
    label: "NEIGHBOURHOOD DAYS",
    summary:
      "Eight days, one neighbourhood each, and every place I recommend, sortable by area or by cuisine.",
    teaser:
      "Each day keeps to one part of town, in the order you would walk it, so you never cross London for one stop. Under the days is every restaurant, museum, cafe, bar and shop I recommend, which you can sort by neighbourhood or by cuisine.",
    tags: ["London", "Marylebone", "Notting Hill", "Restaurants", "Museums"],
    notes: [
      "None of the days need doing in order. A few only work on a Sunday, and those say so.",
    ],
    londonDirectory: true,
    sections: [
      {
        title: "Westminster",
        area: "Westminster and St James's",
        blurb: "Trafalgar Square down to Parliament, the War Rooms and St James's Park, then fish and chips and a martini in Mayfair.",
        activities: [
          {
            description: "National Gallery, on Trafalgar Square.",
            places: [{ name: "National Gallery" }],
          },
          {
            description: "Walk down Whitehall to Westminster.",
            places: [{ name: "Westminster" }],
          },
          {
            description: "Churchill War Rooms.",
            places: [{ name: "Churchill War Rooms" }],
          },
          {
            description: "Walk through St James's Park and on through Green Park.",
            places: [{ name: "St James's Park" }, { name: "Green Park" }],
          },
          {
            description: "Fish and chips at The Mayfair Chippy.",
            places: [{ name: "The Mayfair Chippy" }],
          },
          {
            description:
              "Martinis at The Connaught Bar. Two maximum, we will die. Walk in and be prepared to wait.",
            places: [{ name: "The Connaught Bar" }],
          },
        ],
      },
      {
        title: "Marylebone",
        area: "Marylebone",
        blurb: "Marylebone High Street and the Sunday farmers' market, a roast, then up through Regent's Park to Primrose Hill and along the canal to Camden.",
        note: "Do this one on a Sunday, for the farmers' market (until 14:00) and the roast.",
        tiktok: [
          {
            url: "https://www.tiktok.com/@lexiemesko/video/7696848555817979150",
            label: "A fall day in north-west London on TikTok",
          },
        ],
        activities: [
          {
            description: "Coffee at WatchHouse, or brunch at Abuelo.",
            places: [
              { name: "WatchHouse", near: "Marylebone, London" },
              { name: "Abuelo", near: "Cavendish Place, London" },
            ],
          },
          {
            description:
              "Shop on Marylebone High Street, with La Fromagerie and Bonne Bouche on the way.",
            places: [
              { name: "Marylebone High Street", note: "My favourite in central London." },
              { name: "La Fromagerie", near: "Marylebone, London" },
              { name: "Bonne Bouche", near: "Marylebone, London" },
            ],
          },
          {
            description: "Marylebone Farmers Market. Get the Turkish gözleme.",
            places: [{ name: "Marylebone Farmers Market" }],
          },
          {
            description: "Sunday roast at The George.",
            places: [{ name: "The George", near: "Great Portland Street, London" }],
          },
          {
            description: "Walk up through Regent's Park to Primrose Hill.",
            places: [{ name: "Regent's Park" }, { name: "Primrose Hill" }],
          },
          {
            description: "Follow Regent's Canal along to Camden Market.",
            places: [{ name: "Regent's Canal" }, { name: "Camden Market" }],
          },
        ],
      },
      {
        title: "Clerkenwell and Exmouth Market",
        area: "Clerkenwell",
        blurb: "An evening: drinks, games and dinner on Exmouth Market, then live music late.",
        activities: [
          {
            description: "Drinks at Sessions Arts Club, on Clerkenwell Green.",
            places: [{ name: "Sessions Arts Club" }],
          },
          {
            description: "Walk up to Exmouth Market for wine and games at Cafe Kick.",
            places: [{ name: "Exmouth Market" }, { name: "Cafe Kick" }],
          },
          {
            description: "Dinner at Shawarma Bar. Incredible food, and very easy to get a reservation.",
            places: [{ name: "Shawarma Bar" }],
          },
          {
            description: "A casual drink at Coin Laundry, a few doors down.",
            places: [{ name: "Coin Laundry" }],
          },
          {
            description: "Nightjar, for live music until late.",
            places: [{ name: "Nightjar", near: "City Road, London" }],
          },
        ],
      },
      {
        title: "Notting Hill",
        area: "Notting Hill",
        blurb: "Little Venice into Notting Hill, Portobello Road, dinner at The Pelican and a night at The Fat Badger.",
        tiktok: [
          {
            url: "https://www.tiktok.com/@lexiemesko/video/7698342564390374670",
            label: "The Fat Badger roast on TikTok",
          },
          {
            url: "https://www.tiktok.com/@lexiemesko/photo/7701755254706130190",
            label: "The Fat Badger roast in photos on TikTok",
          },
        ],
        activities: [
          {
            description: "Start at Little Venice and walk into Notting Hill.",
            places: [{ name: "Little Venice" }, { name: "Notting Hill" }],
          },
          {
            description: "Sandwiches at Dal Fiorentino, on Westbourne Grove.",
            places: [{ name: "Dal Fiorentino", near: "Westbourne Grove, London" }],
          },
          {
            description:
              "Portobello Road Market. Stop at Clobber in the market for vintage Burberry at great prices.",
            places: [
              { name: "Portobello Road Market" },
              { name: "Clobber", url: "https://www.instagram.com/clobberoflondon/" },
            ],
          },
          {
            description: "Dinner at The Pelican.",
            places: [{ name: "The Pelican", near: "Notting Hill, London" }],
          },
          {
            description:
              "Check the queue at The Fat Badger, and wait with a drink at Frankie's or the Golborne Deli & Wine Store.",
            places: [
              { name: "The Fat Badger" },
              { name: "Frankie's", near: "Golborne Road, London" },
              { name: "Golborne Deli & Wine Store" },
            ],
          },
          { description: "Night out at The Fat Badger. Live music, cute guys." },
          {
            description: "Or The Westbourne, for casual, lively drinks.",
            places: [
              {
                name: "The Westbourne",
                note: "Lots of Americans and really cute guys",
              },
            ],
          },
        ],
      },
      {
        title: "Kensington",
        area: "Kensington",
        blurb: "The Design Museum, Kensington High Street, afternoon tea, Kensington Palace and Hyde Park, then a roast.",
        note: "Best on a Sunday, because it ends with a roast.",
        activities: [
          {
            description: "Design Museum.",
            places: [{ name: "Design Museum" }],
          },
          {
            description: "Walk Kensington High Street, for the shops and the cafes.",
            places: [{ name: "Kensington High Street" }],
          },
          {
            description: "Afternoon tea at Candella.",
            places: [{ name: "Candella Tea Room" }],
          },
          {
            description: "Kensington Palace, then walk through Kensington Gardens into Hyde Park.",
            places: [{ name: "Kensington Palace" }, { name: "Hyde Park" }],
          },
          {
            description: "Sunday roast at the Hereford Arms.",
            places: [{ name: "Hereford Arms" }],
          },
        ],
      },
      {
        title: "Columbia Road and Brick Lane",
        area: "Bethnal Green and Columbia Road",
        blurb: "Hackney City Farm, the flower market, a roast on Columbia Road, then Brick Lane and Spitalfields.",
        note: "Columbia Road Flower Market only happens on Sundays, so this one really does have to be a Sunday.",
        activities: [
          {
            description: "Hackney City Farm.",
            places: [{ name: "Hackney City Farm" }],
          },
          {
            description: "Walk over to Columbia Road Flower Market and wander it.",
            places: [{ name: "Columbia Road Flower Market" }],
          },
          {
            description: "Sunday roast at The Royal Oak.",
            places: [{ name: "The Royal Oak", near: "Columbia Road, London" }],
          },
          {
            description: "Browse Brick Lane Vintage Market.",
            places: [{ name: "Brick Lane Vintage Market" }],
          },
          {
            description: "Old Spitalfields Market.",
            places: [{ name: "Old Spitalfields Market" }],
          },
        ],
      },
      {
        title: "Brick Lane and Shoreditch",
        area: "Shoreditch",
        blurb: "Bagels on Brick Lane, the shops on Redchurch Street, then drinks at Seed Library and dinner at Lagana.",
        activities: [
          {
            description: "Salt beef bagels from Beigel Bake.",
            places: [{ name: "Beigel Bake" }],
          },
          {
            description: "Walk up Brick Lane and along Redchurch Street.",
            places: [{ name: "Brick Lane" }, { name: "Redchurch Street" }],
          },
          {
            description: "Explore Shoreditch High Street.",
            places: [{ name: "Shoreditch High Street" }],
          },
          {
            description: "Drinks at Seed Library.",
            places: [{ name: "Seed Library" }],
          },
          {
            description: "Dinner at Lagana.",
            places: [{ name: "Lagana", near: "Great Eastern Street, London" }],
          },
        ],
      },
      {
        title: "Walthamstow",
        area: "Walthamstow",
        blurb: "Brunch, an indoor market, a yard full of neon signs and the William Morris Gallery.",
        note: "God's Own Junkyard only opens Friday to Sunday.",
        activities: [
          {
            description: "Brunch at Hucks.",
            places: [{ name: "Hucks", near: "Walthamstow, London" }],
          },
          {
            description: "Wood Street Indoor Market.",
            places: [{ name: "Wood Street Indoor Market", near: "Walthamstow, London" }],
          },
          {
            description: "God's Own Junkyard, with a drink at the Rolling Scones cafe inside.",
            places: [
              { name: "God's Own Junkyard", near: "Walthamstow, London" },
              { name: "Rolling Scones", near: "Walthamstow, London" },
            ],
          },
          {
            description: "William Morris Gallery.",
            places: [{ name: "William Morris Gallery", near: "Walthamstow, London" }],
          },
        ],
      },
    ],
  },
  {
    slug: "cambridge",
    parent: "united-kingdom",
    title: "Cambridge",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/photo/7709086010709118222",
        label: "A day in Cambridge on TikTok",
      },
    ],
    destination: "Cambridge",
    country: "England",
    cover: cambridge,
    coords: { lat: 52.2053, lon: 0.1218 },
    label: "DAY TRIP",
    summary: "An hour from London, and a full day once you are there.",
    teaser:
      "Close enough to do on a whim and pretty enough that you will wish you had booked a night. Punting, the colleges, and a long lunch.",
    tags: ["Day trip", "Punting", "Colleges"],
    sections: [
      {
        title: "A perfect day in Cambridge",
        note: "About an hour by train from King's Cross, so an easy day out and back. Punting is the one thing worth haggling over: negotiate the price, or take a self-guided boat, which is much cheaper than a chauffeured tour.",
        activities: [
          {
            description: "Train from London King's Cross to Cambridge.",
            places: [
              { name: "London King's Cross", near: "London, England" },
              { name: "Cambridge", near: "England" },
            ],
          },
          {
            description: "Coffee at Pages Coffee to start.",
            places: [{ name: "Pages Coffee", near: "Cambridge, England" }],
          },
          {
            description: "King's College, for the chapel.",
            places: [
              { name: "King's College", near: "Cambridge, England" },
              { name: "King's College Chapel", near: "Cambridge, England" },
            ],
          },
          {
            description:
              "Trinity College, and the apple tree by the Great Gate. It is grown from the Woolsthorpe tree, the one Newton was sitting under when gravity occurred to him.",
            places: [{ name: "Trinity College", near: "Cambridge, England" }],
          },
          {
            description: "St John's College.",
            places: [{ name: "St John's College", near: "Cambridge, England" }],
          },
          {
            description: "Walk through the market in the centre of town.",
            places: [{ name: "Cambridge Market Square", near: "England" }],
          },
          {
            description:
              "The Eagle, the pub where Crick and Watson walked in and announced they had worked out the structure of DNA.",
            places: [{ name: "The Eagle", near: "Cambridge, England" }],
          },
          {
            description: "Punting on the Cam. Read the note above before you pay for anything.",
            places: [{ name: "River Cam", near: "Cambridge, England" }],
          },
          { description: "Train back to London." },
        ],
      },
    ],
  },
  {
    slug: "winchester",
    parent: "united-kingdom",
    title: "Winchester",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7708742254759890190",
        label: "A day trip to Winchester on TikTok",
      },
    ],
    destination: "Winchester",
    country: "England",
    cover: winchester,
    coords: { lat: 51.0632, lon: -1.308 },
    label: "DAY TRIP",
    summary: "About an hour by train from London: a long lunch, three pubs and pizza.",
    teaser:
      "Right on the edge of the South Downs, full of old streets and cosy pubs, and less than an hour from Waterloo.",
    tags: ["Day trip", "Pubs", "Lunch"],
    sections: [
      {
        title: "A day in Winchester",
        activities: [
          {
            description: "Train from London Waterloo to Winchester.",
            places: [
              { name: "London Waterloo", near: "London, England" },
              { name: "Winchester", near: "England" },
            ],
          },
          {
            description: "Walk down the High Street to lunch at Chesil Rectory.",
            places: [
              {
                name: "Chesil Rectory",
                near: "Winchester, England",
                note: "Wild mushroom and truffle tartlet 10/10, confit duck terrine 9/10, roast Alresford pheasant 8/10, pork fillet 8/10, boozy espresso sundae 4/10",
              },
            ],
          },
          {
            description: "A pint at the Wykeham Arms.",
            places: [{ name: "Wykeham Arms", near: "Winchester, England" }],
          },
          {
            description: "Drinks at The Old Vine, by the cathedral.",
            places: [{ name: "The Old Vine", near: "Winchester, England" }],
          },
          {
            description: "Cocktails at Greens, on Jewry Street.",
            places: [{ name: "Greens", near: "Jewry Street, Winchester, England" }],
          },
          {
            description: "Pizza at Five Boroughs, a few doors along.",
            places: [{ name: "Five Boroughs Pizza", near: "Jewry Street, Winchester, England" }],
          },
          { description: "Train back to London." },
        ],
      },
    ],
  },
  {
    slug: "oxford",
    parent: "united-kingdom",
    title: "Oxford",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7720637790328818957",
        label: "The Oxford day trip on TikTok",
      },
    ],
    destination: "Oxford",
    country: "England",
    cover: oxford,
    coords: { lat: 51.752, lon: -1.2577 },
    label: "DAY TRIP",
    summary: "The Christmas market, lunch on Little Clarendon Street, the Bear Inn, the colleges and Einstein's blackboard.",
    teaser: "Colleges, markets and old pubs, about an hour and a half from Marylebone.",
    tags: ["Day trip", "Christmas market", "Colleges"],
    sections: [
      {
        title: "A day in Oxford",
        activities: [
          {
            time: "10:06",
            description: "Train from London Marylebone to Oxford.",
            places: [
              { name: "London Marylebone", near: "London, England" },
              { name: "Oxford", near: "England" },
            ],
          },
          {
            description: "Broad Street Christmas Market, then up St Giles' to Little Clarendon Street.",
            places: [
              { name: "Broad Street", near: "Oxford, England" },
              { name: "St Giles'", near: "Oxford, England" },
              { name: "Little Clarendon Street", near: "Oxford, England" },
            ],
          },
          {
            time: "12:30",
            description: "Lunch at Pierre Victoire.",
            places: [{ name: "Pierre Victoire", near: "Little Clarendon Street, Oxford, England" }],
          },
          {
            description: "Oxford Covered Market.",
            places: [{ name: "Oxford Covered Market", near: "Oxford, England" }],
          },
          {
            description: "Drinks at The Bear Inn.",
            places: [{ name: "The Bear Inn", near: "Oxford, England" }],
          },
          {
            description: "St Mary's Passage, the Radcliffe Camera, the Old Bodleian courtyard and the Bridge of Sighs.",
            places: [
              { name: "St Mary's Passage", near: "Oxford, England" },
              { name: "Radcliffe Camera", near: "Oxford, England" },
              { name: "Bodleian Library", near: "Oxford, England" },
              { name: "Bridge of Sighs", near: "Oxford, England" },
            ],
          },
          {
            description: "New College chapel and the Harry Potter filming spots.",
            places: [{ name: "New College", near: "Oxford, England" }],
          },
          {
            description: "Einstein's blackboard at the History of Science Museum.",
            places: [{ name: "History of Science Museum", near: "Oxford, England" }],
          },
          { time: "16:19", description: "Train back to London Marylebone." },
        ],
      },
    ],
  },
  {
    slug: "cotswolds",
    parent: "united-kingdom",
    title: "The Cotswolds",
    destination: "Cotswolds",
    country: "England",
    cover: cotswolds,
    coords: { lat: 51.833, lon: -1.8433 },
    label: "DAY TRIP",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7702449645280185614",
        label: "Estelle Manor on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7717667282108894494",
        label: "Cowley Manor Experimental on TikTok",
      },
    ],
    summary: "Honey-coloured villages, and which ones are worth the drive.",
    teaser:
      "Doable in a day from London if you start early, better over a weekend. The villages are close together and each one takes about an hour.",
    tags: ["Day trip", "Villages", "Countryside"],
    sections: [
      {
        title: "The Cotswolds, village by village",
        note: "A day trip out of London. The train from Paddington to Moreton-in-Marsh takes about an hour and a half, and you taxi between the villages at either end of the walk.",
        activities: [
          {
            time: "08:20",
            description: "Walk or Uber to London Paddington.",
            places: [{ name: "London Paddington", near: "London, England" }],
          },
          { time: "08:51", description: "Train from London Paddington." },
          {
            time: "10:18",
            description: "Arrive at Moreton-in-Marsh.",
            places: [{ name: "Moreton-in-Marsh" }],
          },
          {
            time: "10:20",
            description: "Coffee at Martha's Coffee House.",
            places: [{ name: "Martha's Coffee House", near: "Moreton-in-Marsh" }],
          },
          { time: "10:40", description: "Taxi to Stow-on-the-Wold." },
          {
            time: "11:00",
            description: "Stow-on-the-Wold: Market Square, St Edward's Church, and a quick browse.",
            places: [
              { name: "Stow-on-the-Wold" },
              { name: "Market Square", near: "Stow-on-the-Wold" },
              { name: "St Edward's Church", near: "Stow-on-the-Wold" },
            ],
          },
          {
            time: "11:35",
            description: "Lunch at The Porch House or The Old Butchers.",
            places: [
              { name: "The Porch House", near: "Stow-on-the-Wold" },
              { name: "The Old Butchers", near: "Stow-on-the-Wold" },
            ],
          },
          { time: "12:20", description: "Begin the countryside walk." },
          {
            time: "13:05",
            description: "Lower Slaughter.",
            places: [{ name: "Lower Slaughter" }],
          },
          { time: "13:20", description: "Walk to Upper Slaughter." },
          {
            time: "13:40",
            description: "Upper Slaughter, for the river and the manor views.",
            places: [{ name: "Upper Slaughter" }],
          },
          { time: "13:55", description: "Walk to Bourton-on-the-Water." },
          {
            time: "14:25",
            description: "Bourton-on-the-Water: the bridges, a quick browse, ice cream.",
            places: [{ name: "Bourton-on-the-Water" }],
          },
          { time: "15:10", description: "Taxi back to Moreton-in-Marsh." },
          { time: "15:30", description: "At the station, with a buffer." },
          { time: "15:54", description: "Train to London Paddington." },
          { time: "17:25", description: "Arrive at Paddington." },
          { time: "18:00", description: "Home." },
          { time: "19:15", description: "Leave for dinner." },
          {
            time: "19:45",
            description: "Dinner at DakaDaka.",
            places: [{ name: "DakaDaka", near: "London, England" }],
          },
          { time: "21:00", description: "A pub crawl after, if there is anything on." },
        ],
      },
    ],
  },
  {
    slug: "whitstable",
    parent: "united-kingdom",
    title: "Whitstable",
    destination: "Whitstable",
    country: "England",
    cover: whitstable,
    coords: { lat: 51.361, lon: 1.0257 },
    label: "DAY TRIP",
    tiktok: "https://www.tiktok.com/@lexiemesko/video/7679983128546479374",
    summary: "Oysters on the Kent coast, about ninety minutes out of London.",
    teaser:
      "A seaside day trip that is really about the food. Oysters, the harbour, and the beach huts along the shingle.",
    tags: ["Day trip", "Oysters", "Seaside"],
    sections: [
      {
        title: "A day in Whitstable",
        tiktok: [
          {
            url: "https://www.tiktok.com/@lexiemesko/video/7679983128546479374",
            label: "The Whitstable day on TikTok",
          },
          {
            url: "https://www.tiktok.com/@lexiemesko/video/7696547333386833166",
            label: "A Soho date night on TikTok",
          },
        ],
        photoKey: "whitstable",
        note: "Whitstable is on the Kent coast, a bit over an hour by train from St Pancras. You spend the day out of London and pick the evening back up in town.",
        activities: [
          { time: "09:30", description: "Leave." },
          {
            description: "Fortitude Bakery on the way.",
            places: [{ name: "Fortitude Bakery" }],
          },
          {
            description: "Nineteen minute walk to St Pancras.",
            places: [{ name: "St Pancras International" }],
          },
          { time: "10:30", description: "Train from St Pancras." },
          {
            time: "12:00",
            description: "Walk into Whitstable.",
            places: [{ name: "Whitstable", near: "Kent, England" }],
          },
          {
            time: "13:45",
            description: "Lunch at The Sportsman, finishing around 15:30.",
            places: [{ name: "The Sportsman", near: "Seasalter, Kent" }],
          },
          { time: "15:40", description: "Taxi back to the train in Whitstable." },
          { time: "17:45", description: "Back in London to change and get ready." },
          {
            time: "20:00",
            description: "Drinks at Bar Finch.",
            places: [{ name: "Bar Finch" }],
          },
          {
            time: "21:15",
            description: "Dinner at Berenjak.",
            places: [{ name: "Berenjak" }],
          },
          {
            time: "22:45",
            description: "Ronnie Scott's.",
            places: [{ name: "Ronnie Scott's" }],
          },
        ],
      },
    ],
  },
  {
    slug: "sunday-roasts",
    parent: "united-kingdom",
    hideFromIndex: true,
    roastTable: true,
    cover: roastCover,
    title: "Sunday Roasts, Ranked",
    destination: "Sunday Roasts",
    country: "England",
    coords: { lat: 51.5074, lon: -0.1278 },
    label: "RANKED",
    tiktok: [
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7694253171199200526",
        label: "The roast ranking on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/video/7698342564390374670",
        label: "The Fat Badger roast on TikTok",
      },
      {
        url: "https://www.tiktok.com/@lexiemesko/photo/7701755254706130190",
        label: "The Fat Badger roast in photos on TikTok",
      },
    ],
    summary: "Every roast I have had, scored across ten categories and weighted. The whole spreadsheet.",
    teaser:
      "I have been keeping a spreadsheet. Every roast is scored out of five on ten separate things, weighted, and averaged. Here it is in full, best first, with what I actually thought of each one.",
    tags: ["Sunday roast", "London", "Spreadsheet"],
    notes: [
      "A category marked n/a means the pub did not offer it at all, so it is dropped from that pub's average rather than scored as a zero. Nobody loses points for not having a pudding they never claimed to have.",
      "The weighting is mine and it is not neutral: the meat is a fifth of the score on its own, and gravy, pudding, portion and vibe are worth a tenth each.",
    ],
    sections: [],
  },
  {
    slug: "new-york",
    title: "New York Day Routes",
    destination: "New York",
    country: "United States",
    coords: { lat: 40.7128, lon: -74.006 },
    cover: newYork,
    label: "DAY ROUTES",
    summary:
      "Five routes through the city, built for people visiting, plus a very long list of everything else.",
    teaser:
      "These are days I have actually walked people through, one neighbourhood at a time. They are not meant to be done in order, so take whichever fits where you are staying.",
    tags: ["Pizza", "Red Hook", "Comedy Cellar"],
    notes: [
      "Each route below is a self-contained day. Pick the one that suits the part of town you are in rather than doing them in sequence.",
    ],
    sections: [
      {
        title: "The High Line, then a pizza crawl",
        activities: [
          {
            description: "Subway up to the Vessel, and grab a coffee for the walk.",
            places: [{ name: "Vessel", near: "New York, NY" }],
          },
          {
            description: "Walk down the High Line, the old elevated railway turned park.",
            places: [{ name: "The High Line", near: "New York, NY" }],
          },
          {
            description: "Through Chelsea Market for nibbles, then Little Island.",
            places: [
              { name: "Chelsea Market", near: "New York, NY" },
              { name: "Little Island", near: "New York, NY" },
            ],
          },
          {
            description: "Shop the Meatpacking District.",
            places: [{ name: "Meatpacking District", near: "New York, NY" }],
          },
          {
            description: "Self-guided pizza tour. Walk in everywhere.",
            places: [
              { name: "Mama's TOO!", near: "New York, NY" },
              { name: "Joe's Pizza", near: "New York, NY" },
              { name: "Bleecker Street Pizza", near: "New York, NY" },
              { name: "L'Industrie Pizzeria", near: "Brooklyn, NY" },
              { name: "Made in New York Pizza", near: "New York, NY" },
            ],
          },
          {
            description:
              "Ten minutes to Pier 45, the Christopher Street pier, and eat the pizza on the West Side Highway.",
            places: [{ name: "Pier 45", near: "New York, NY" }],
          },
          {
            description:
              "Head to the East Village and put your name down at Thursday Kitchen, Soothr or Cafe Mogador.",
            places: [
              { name: "Thursday Kitchen", near: "New York, NY" },
              { name: "Soothr", near: "New York, NY" },
              { name: "Cafe Mogador", near: "New York, NY" },
            ],
          },
          {
            description: "Bar crawl around St Mark's Place, in this order.",
            places: [
              { name: "Superbueno", near: "New York, NY" },
              { name: "Lovers of Today", near: "New York, NY" },
              { name: "Please Don't Tell", near: "New York, NY" },
              { name: "Holiday Cocktail Lounge", near: "New York, NY" },
              { name: "Dead & Co", near: "New York, NY" },
            ],
          },
          {
            description: "If you want to go out out, Dream Baby and Joyface are the dancey ones.",
            places: [
              { name: "Dream Baby", near: "New York, NY" },
              { name: "Joyface", near: "New York, NY" },
            ],
          },
        ],
      },
      {
        title: "Lower East Side and Chinatown",
        note: "Bring cash for the Chinatown places.",
        activities: [
          {
            description: "Coffee, a pastry and a shop around Essex Market.",
            places: [{ name: "Essex Market", near: "New York, NY" }],
          },
          {
            description: "Self-guided Chinatown food tour. All walk-ins.",
            places: [
              { name: "Vanessa's Dumpling House", near: "New York, NY" },
              { name: "Tasty Dumpling", near: "New York, NY" },
              { name: "Shu Jiao Fu Zhou", near: "New York, NY" },
              { name: "Golden Steamer", near: "New York, NY" },
              { name: "Jin Mei Dumpling", near: "New York, NY" },
              { name: "Super Taste", near: "New York, NY" },
            ],
          },
          {
            time: "14:30",
            description: "Tenement Museum tour. Book a time slot.",
            places: [{ name: "Tenement Museum", near: "New York, NY" }],
          },
          {
            description: "Mimi's Frozen Yogurt.",
            places: [{ name: "Mimi's Frozen Yogurt", near: "New York, NY" }],
          },
          {
            time: "16:30",
            description:
              "Double Chicken Please. Reservations are limited, so if you have not got one, queue from 16:30.",
            places: [{ name: "Double Chicken Please", near: "New York, NY" }],
          },
          { description: "Change and get ready for dinner." },
          {
            time: "20:00",
            description: "Dinner at Anton's.",
            places: [{ name: "Anton's", near: "New York, NY" }],
          },
          {
            time: "22:30",
            description: "Comedy Cellar.",
            places: [{ name: "Comedy Cellar", near: "New York, NY" }],
          },
          {
            time: "00:00",
            description: "A late drink in the West Village, if anyone is still going.",
          },
        ],
      },
      {
        title: "FiDi, then the ferry to Red Hook",
        activities: [
          {
            description:
              "Early tennis at the Hudson River Park courts, just south of Pier 40 in Greenwich Village, around West Houston and the Greenway.",
            places: [{ name: "Hudson River Park Tennis Courts", near: "New York, NY" }],
          },
          { description: "Long walk down to FiDi." },
          {
            description: "Pick up bagels at Liberty Bagels and eat them at the Battery.",
            places: [
              { name: "Liberty Bagels", near: "New York, NY" },
              { name: "The Battery", near: "New York, NY" },
            ],
          },
          {
            description:
              "The 9/11 Museum and Memorial, or a Tribeca tour. The museum needs timed tickets bought ahead.",
            places: [
              { name: "9/11 Memorial & Museum", near: "New York, NY" },
              { name: "Tribeca", near: "New York, NY" },
            ],
          },
          {
            description: "Meet at the Oculus and walk around the World Trade Center.",
            places: [{ name: "Oculus", near: "New York, NY" }],
          },
          {
            description:
              "Ferry from Pier 11 at Wall Street over to Red Hook. Download the NYC Ferry app for tickets.",
            places: [
              { name: "Pier 11 Wall Street", near: "New York, NY" },
              { name: "Red Hook", near: "Brooklyn, NY" },
            ],
          },
          {
            description: "Pre-dinner drinks.",
            places: [
              { name: "Brooklyn Crab", near: "Brooklyn, NY" },
              { name: "Strong Rope Brewery", near: "Brooklyn, NY" },
              { name: "Red Hook Winery", near: "Brooklyn, NY" },
            ],
          },
          {
            time: "19:00",
            description: "Dinner at Red Hook Tavern.",
            places: [{ name: "Red Hook Tavern", near: "Brooklyn, NY" }],
          },
          { time: "21:00", description: "Ferry back to Wall Street, then to Greenwich Village." },
          {
            time: "22:30",
            description: "Cafe Wha?",
            places: [{ name: "Cafe Wha?", near: "New York, NY" }],
          },
          {
            time: "00:00",
            description: "A late drink in the West Village.",
            places: [
              { name: "Dante West Village", near: "New York, NY" },
              { name: "Katana Kitten", near: "New York, NY" },
              { name: "Sip & Guzzle", near: "New York, NY" },
              { name: "Employees Only", near: "New York, NY" },
              { name: "The Happiest Hour", near: "New York, NY" },
            ],
          },
        ],
      },
      {
        title: "Central Park, then Greenpoint",
        note: "Pick one museum. All three would be insane.",
        activities: [
          {
            description: "Pick up chicken Caesar wraps from Milano Market.",
            places: [{ name: "Milano Market", near: "New York, NY" }],
          },
          {
            description:
              "Picnic in Central Park. Walk the reservoir, eat on the Great Lawn, see Bethesda Terrace and Bow Bridge, lounge in Sheep Meadow.",
            places: [
              { name: "Central Park", near: "New York, NY" },
              { name: "Bethesda Terrace", near: "New York, NY" },
              { name: "Bow Bridge", near: "New York, NY" },
              { name: "Sheep Meadow", near: "New York, NY" },
            ],
          },
          {
            description: "The one museum, done while you are up here.",
            places: [
              { name: "The Met", near: "New York, NY" },
              { name: "American Museum of Natural History", near: "New York, NY" },
              { name: "MoMA", near: "New York, NY" },
            ],
          },
          {
            description: "Optional drink at Tavern on the Green.",
            places: [{ name: "Tavern on the Green", near: "New York, NY" }],
          },
          { description: "Go home and change for Greenpoint." },
          {
            description:
              "If you fancy it, walk the Williamsburg Bridge, then Bedford, Berry, Wythe and the side streets.",
            places: [
              { name: "Williamsburg Bridge", near: "New York, NY" },
              { name: "Bedford Avenue", near: "Brooklyn, NY" },
            ],
          },
          {
            description: "Pre-dinner drinks at Bar Americano. You must go, the drinks are so good.",
            places: [{ name: "Bar Americano", near: "Brooklyn, NY" }],
          },
          {
            description: "Dinner at Oxomoco.",
            places: [{ name: "Oxomoco", near: "Brooklyn, NY" }],
          },
          {
            description: "If everyone else goes home, the jazz rooms are great vibes.",
            places: [
              { name: "Village Vanguard", near: "New York, NY" },
              { name: "Smalls Jazz Club", near: "New York, NY" },
              { name: "Mezzrow", near: "New York, NY" },
              { name: "Blue Note", near: "New York, NY" },
            ],
          },
        ],
      },
      {
        title: "Dimes Square, at leisure",
        activities: [
          { description: "Day at your leisure." },
          { description: "Go home and change." },
          {
            description: "Put your name down at Kiki's, then drink around Dimes Square.",
            places: [
              { name: "Kiki's", near: "New York, NY" },
              { name: "Dimes Square", near: "New York, NY" },
            ],
          },
          { description: "Dinner at Kiki's." },
          {
            description: "Out afterwards.",
            places: [
              { name: "Le Dive", near: "New York, NY" },
              { name: "Outer Heaven", near: "New York, NY" },
              { name: "169 Bar", near: "New York, NY" },
              { name: "The Flower Shop", near: "New York, NY" },
            ],
          },
        ],
      },
      {
        title: "The bucket list",
        places: [
          { name: "Aunt Jake's", near: "New York, NY", note: "The pasta class." },
          { name: "Queens Night Market", near: "New York, NY" },
          { name: "The Cloisters", near: "New York, NY" },
          {
            name: "Blue Hill at Stone Barns",
            near: "Tarrytown, NY",
            note: "A Tarrytown day, and the lunch trays.",
          },
          { name: "Roosevelt Island Tramway", near: "New York, NY", note: "The cable car." },
          { name: "Batsu", near: "New York, NY", note: "Japanese comedy." },
          { name: "Empire State Building", near: "New York, NY", note: "The stair climb." },
          { name: "New York Botanical Garden", near: "Bronx, NY" },
          { name: "Arthur Avenue", near: "Bronx, NY" },
        ],
        items: [
          "Walk the whole of Manhattan, top to bottom.",
          "The $30 under-30 ballet tickets.",
          "A Korean scalp spa.",
          "A candlelight concert for an artist I actually like.",
        ],
      },
      {
        title: "Nights out and odd things",
        tiktok: [
          {
            url: "https://www.tiktok.com/@lexiemesko/video/7720289843527421198",
            label: "The Box, New York vs London on TikTok",
          },
        ],
        places: [
          { name: "Django", near: "New York, NY" },
          { name: "The Slipper Room", near: "New York, NY" },
          { name: "The Cauldron", near: "New York, NY", note: "Alcohol potions." },
          { name: "Liquor Lab", near: "New York, NY" },
          { name: "Syndicated", near: "Brooklyn, NY", note: "Dinner and a film." },
          { name: "Cellar Dog", near: "New York, NY" },
          { name: "Bedroom 6", near: "New York, NY", note: "Absinthe." },
          { name: "Tokyo Record Bar", near: "New York, NY" },
          { name: "Casa La Femme", near: "New York, NY", note: "Belly dancers." },
          { name: "Bathtub Gin", near: "New York, NY", note: "Every other Wednesday." },
          { name: "Music Inn", near: "New York, NY", note: "Thursdays." },
          { name: "Madison Square Garden", near: "New York, NY", note: "For the rodeo." },
        ],
        items: [
          "Paint and pour.",
          "A night skate in Brooklyn.",
          "Swingers or Spin, for crazy golf and ping pong.",
          "A bottomless sake omakase.",
        ],
      },
      {
        title: "Party restaurants, where the food is fine but the party never stops",
        note: "Nobody goes to these for the cooking. The music is loud, everyone ends up on their feet, and dinner turns into a night out without anyone planning it.",
        places: [
          { name: "Le Baratin", near: "New York, NY" },
          { name: "HaSalon", near: "New York, NY" },
          { name: "Puglia", near: "New York, NY" },
          { name: "Patrizia's", near: "New York, NY" },
        ],
      },
      {
        title: "Classes and making things",
        places: [
          {
            name: "Happy Medium",
            url: "https://happy-medium.co/events/build-a-chair",
            note: "Build a chair.",
          },
          {
            name: "Miss American Pie",
            url: "https://missamericanpienyc.getbento.com/store/event/none/",
            note: "Pie class.",
          },
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
