/**
 * Camera roll shots, attached to a page by folder name.
 *
 * Drop files into src/assets/photos/<key>/ and they appear on the page whose
 * key that is. The key is the itinerary or guide slug, except for a section of
 * a bigger page (a day trip inside United Kingdom, say), which sets its own
 * photoKey.
 *
 * Files are picked up automatically, so adding a photo is a file copy plus a
 * caption below. Name them 01.jpg, 02.jpg and so on: they show in filename
 * order, which is the only ordering the folder can carry. Suffix a landscape
 * shot with -w (11-w.jpg) and it takes a double-width tile instead of being
 * cropped to a portrait one.
 */
const files = import.meta.glob("../assets/photos/*/*.{jpg,jpeg,JPG,png}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/**
 * What was happening in the shot, keyed by "<folder>/<filename>". A photo with
 * nothing here still shows; it just runs without a line under it.
 */
const CAPTIONS: Record<string, string> = {
  // San Sebastian. These describe what is in the frame and are waiting to be
  // replaced with what Lexie actually remembers about each one.
  "san-sebastian/01.jpg": "Tortilla and a coffee at Bar Antonio.",
  "san-sebastian/02.jpg": "Outside Bar Néstor, in the queue.",
  "san-sebastian/03.jpg": "Outside Ganbara.",
  "san-sebastian/04.jpg": "Tomato salad, one pintxo and two glasses of white at Ganbara.",
  "san-sebastian/05.jpg": "A quick photo stop on the Secret Food Tour.",
  "san-sebastian/06.jpg": "Carrilleras de ternera at Casa Senra: veal cheeks glazed in red wine, with mashed potato.",
  "san-sebastian/07.jpg": "The Buen Pastor cathedral.",

  // Japan. Where the shot clearly matches a stop in the itinerary it is named;
  // the rest describe the frame until Lexie says what was going on.
  "japan/01.jpg": "Strawberry daifuku, one red bean and one custard.",
  "japan/02.jpg": "Wagyu skewers going onto the griddle.",
  "japan/03.jpg": "Fatty tuna at Maguroya Kurogin.",
  "japan/04.jpg": "The 3D cat billboard in Shinjuku.",
  "japan/05.jpg": "A 3D latte at Hat Coffee in Asakusa.",
  "japan/06.jpg": "A margherita, twelve days into the trip.",
  "japan/07.jpg": "Harry's hedgehog cafe, off Nakamise.",
  "japan/08.jpg": "The truffle shoyu ramen at Ginza Kagari.",
  "japan/09.jpg": "A deer at Nara Park.",
  "japan/10.jpg": "Picking patches, Harajuku denim shopping.",
  "japan/11-w.jpg": "Dotonbori in the middle of the day.",
  "japan/12.jpg": "A plate of one-bite gyoza.",
  "japan/13-w.jpg": "Go-karting through Shibuya, 19:30 start.",
  "japan/14.jpg": "Baseball at the Tokyo Dome.",
  "japan/15.jpg": "Carbonara udon, under all that foam.",

  // Peru.
  "peru/01.jpg": "Cusco, from the hills above the centre.",
  "peru/02.jpg": "Udon, maki and karaage, a long way from Japan.",
  "peru/03.jpg": "Feeding an alpaca at a weaving demonstration.",
  "peru/04.jpg": "Horses waiting on the Rainbow Mountain trail, for anyone who has had enough.",
  "peru/05.jpg": "The trailhead at Chachabamba, where the short Inca Trail starts.",
  "peru/06-w.jpg": "Machu Picchu, with Huayna Picchu behind.",
  "peru/07-w.jpg": "The top of Rainbow Mountain, and an alpaca in sunglasses.",
  "peru/08-w.jpg": "Somewhere on the Inca Trail.",
  "peru/09-w.jpg": "A sit-down on the trail steps.",
  "peru/10-w.jpg": "Machu Picchu, and one of the alpacas that keeps the terraces down.",

  // Morocco.
  "morocco/01.jpg": "Zellij and carved plaster, in the Marrakech medina.",
  "morocco/02.jpg": "The cactus garden at Jardin Majorelle.",
  "morocco/03-w.jpg": "Before lift-off, the balloon over the Atlas.",
  "morocco/04.jpg": "Mint tea in the Berber tent afterwards.",
  "morocco/05.jpg": "The hat, and something cold.",
  "morocco/06.jpg": "A salon with the hills out of the window.",
  "morocco/07-w.jpg": "Sitting out with the camels in the Sahara.",
  "morocco/08.jpg": "Riding out into the dunes.",
  "morocco/09.jpg": "A blue door in the medina.",
  "morocco/10.jpg": "Wrapped up against the sand.",
  "morocco/11.jpg": "Looking out over the dunes.",
  "morocco/12.jpg": "The pool, with nothing else planned.",
  "morocco/13.jpg": "The riad courtyard, from the floor above.",
  "morocco/14.jpg": "A courtyard in Fes, through the door.",
  "morocco/15.jpg": "A tile and plaster workshop, above the city.",
  "morocco/16.jpg": "A drink on a Chefchaouen rooftop.",
  "morocco/17.jpg": "The blue steps of Chefchaouen.",
  "morocco/18.jpg": "Sunset cocktails, looking out over the city.",

  // South Africa.
  "south-africa/01-w.jpg": "A seal colony, and what looks like every gull in the Cape.",
  "south-africa/02.jpg": "Looking down on Dias Beach from Cape Point.",
  "south-africa/03-w.jpg": "Two of the Boulders Beach penguins, and their shadows.",
  "south-africa/04.jpg": "The painted houses of Bo-Kaap.",
  "south-africa/05.jpg": "The top of Table Mountain, after Platteklip Gorge.",
  "south-africa/06.jpg": "Out in the vines, on the wine tour.",
  "south-africa/07.jpg": "Kitted up for the shark dive.",
  "south-africa/08.jpg": "Inside the Cango Caves, on the Garden Route.",
  "south-africa/09-w.jpg": "The lodge on the Garden Route, and the view off the deck.",
  "south-africa/10-w.jpg": "Going off the platform.",
  "south-africa/11-w.jpg": "Two elephants, on the 4x4 safari.",
  "south-africa/12-w.jpg": "The bridge over the gorge, at sunset.",
  "south-africa/13-w.jpg": "A lion and a lioness, from the truck.",

  // Egypt.
  "egypt/01.jpg": "The Sphinx at Giza.",
  "egypt/02.jpg": "On camels at Giza.",
  "egypt/03-w.jpg": "In a temple courtyard, somewhere along the cruise.",
  "egypt/04.jpg": "The pylon at the Temple of Horus in Edfu.",
  "egypt/05.jpg": "Henna, done at the temple.",
  "egypt/06.jpg": "Kom Ombo at dusk, with everyone else off the boats.",

  // Galapagos.
  "galapagos/01-w.jpg": "The trail down to the beach, where you can already hear the surf.",
  "galapagos/02.jpg": "The coast, from up on the lava rocks.",
  "galapagos/03-w.jpg": "A cove on the walk, and the water we swam in.",
  "galapagos/04.jpg": "Tuna ceviche.",
  "galapagos/05.jpg": "Kicker Rock, from the boat.",
  "galapagos/06-w.jpg": "White sand, and nobody else on it.",
  "galapagos/07-w.jpg": "Under a giant tortoise shell.",
  "galapagos/08.jpg": "A giant tortoise, just walking around.",
  "galapagos/09.jpg": "Tacos, soup and croquettes.",

  // Thailand.
  "thailand/01.jpg": "Longtails pulled up in the shallows, on the Phi Phi boat day.",
  "thailand/02-w.jpg": "Masks on, in the water under the Phi Phi cliffs.",
  "thailand/03.jpg": "A macaque posing on the beach.",
  "thailand/04.jpg": "Matching hearts, at the village on the Chiang Rai day.",
  "thailand/05-w.jpg": "Between two elephants at Patara, on caregiver day.",

  // Kilimanjaro.
  "kilimanjaro/01-w.jpg": "The group and some of the crew in Moshi, before we set off.",
  "kilimanjaro/02-w.jpg": "Shira Camp, day two, when we still had the energy to jump.",
  "kilimanjaro/03-w.jpg": "Single file, with Mawenzi in the cloud behind.",
  "kilimanjaro/04.jpg": "Breakfast in the mess tent, almost always the highlight.",
  "kilimanjaro/05-w.jpg": "Camp pitched above the cloud line.",
  "kilimanjaro/06.jpg": "Up before the sun, with the tents still frozen.",
  "kilimanjaro/07.jpg": "Sunrise on the ridge, on a summit day that never got above 0F.",
  "kilimanjaro/08.jpg": "A hug near the top.",
  "kilimanjaro/09-w.jpg": "The mountain throwing its own shadow across the cloud, and one of the last glaciers.",
  "kilimanjaro/10.jpg": "Uhuru Peak, 5,895m, at the summit sign.",

  // Vietnam.
  "vietnam/01.jpg": "Pho at Pho Thin in Hanoi, eaten at a steel table.",
  "vietnam/02.jpg": "A drink at Cloud Sky Bar, looking out over Hanoi's rooftops.",
  "vietnam/03.jpg": "Kayaking between the karsts in Ha Long Bay.",
  "vietnam/04.jpg": "The Café Apartments on Nguyen Hue, a cafe or shop on every balcony.",
  "vietnam/05.jpg": "The firing range at the Cu Chi Tunnels, ear defenders on.",

  // Cambodia.
  "cambodia/01.jpg": "A fish pedicure in Siem Reap, which tickles a lot.",
  "cambodia/02.jpg": "Macaques sitting on the fallen stones at Angkor.",
  "cambodia/03.jpg": "Wat Bo, on the walk to the pottery class.",
  "cambodia/04.jpg": "A cow and her calf by the lotus pond, on the countryside bike ride.",
  "cambodia/05-w.jpg": "Hats on for the Khmer gourmet cooking class.",
  "cambodia/06.jpg": "Fresh spring rolls with a peanut dipping sauce, made in class.",
  "cambodia/07-w.jpg": "Certified in basic Khmer cooking, officially.",

  // Mexico City. Named where the shot clearly matches a stop in the itinerary;
  // the rest describe the frame until Lexie says where it was.
  "mexico-city/01.jpg": "A box of pastries to start, almond croissant and a pecan roll.",
  "mexico-city/02.jpg": "The European rooms at Museo Soumaya.",
  "mexico-city/03.jpg": "Tuna in a pool of soy and jalapeño, at lunch.",
  "mexico-city/04.jpg": "Stirring a drink at the bar, under the watercolours.",
  "mexico-city/05.jpg": "A tostada buried under radish, peas and dill.",
  "mexico-city/06.jpg": "A box from Odette, carried out to the car.",
  "mexico-city/07.jpg": "On the steps of the Maya facade at the Anthropology Museum in Chapultepec.",
  "mexico-city/08.jpg": "Through the cactus garden in Chapultepec.",
  "mexico-city/09.jpg": "Blue corn quesadillas off the comal, the taco crawl's first stop.",
  "mexico-city/10.jpg": "Six trays and every salsa on the table.",
  "mexico-city/11.jpg": "El Pescadito, famous for the shrimp tacos.",
  "mexico-city/12.jpg": "Which is why the shrimp taco got a Corona.",
  "mexico-city/13.jpg": "A margarita with a blue sugared rim.",
  "mexico-city/14-w.jpg": "One churro at El Moro, shared.",
  "mexico-city/15-w.jpg": "Outside the Palacio de Bellas Artes.",
  "mexico-city/16.jpg": "Last drinks in the red light, with View-Masters on the table.",

  // Istanbul.
  "istanbul/01-w.jpg": "Dressed and ready on the balcony, the first night.",
  "istanbul/02.jpg": "On a rooftop over the Golden Horn, with the New Mosque lit up behind.",
  "istanbul/03.jpg": "A round of shots, which was how the night went on.",
  "istanbul/04.jpg": "Outside Hagia Sophia.",
  "istanbul/05.jpg": "Inside Hagia Sophia, from the upper gallery.",
  "istanbul/06.jpg": "Iznik tiles and stained glass at Topkapi Palace.",
  "istanbul/07.jpg": "A mixed grill, with bulgur and every sauce.",
  "istanbul/08-w.jpg": "On the Galata Bridge, with Galata Tower on the hill behind.",
  "istanbul/09.jpg": "Turkish breakfast, near Galata Tower.",
  "istanbul/10.jpg": "The coloured houses of Balat.",
  "istanbul/11.jpg": "A ceramics shop in Balat.",

  // Tunisia.
  "tunisia/01.jpg": "Over the ruins at Carthage to the Gulf of Tunis.",
  "tunisia/02.jpg": "Under the arches of the Antonine Baths.",
  "tunisia/03.jpg": "Black tacos and tuna in a yellow sauce, at Cult Bistro.",
  "tunisia/04.jpg": "The chef bringing the card machine over himself.",
  "tunisia/05.jpg": "Jellyfish in the shallows, which kept the swimming brief.",
  "tunisia/06.jpg": "A white horse along the water's edge.",
  "tunisia/07.jpg": "Picked up on the beach, mid-laugh.",
  "tunisia/08.jpg": "Two on a jet ski, one hand off.",
  "tunisia/09.jpg": "Octopus carpaccio with pink peppercorns, for lunch.",
  "tunisia/10.jpg": "The pool at dusk.",
  "tunisia/11.jpg": "Straw umbrellas on the dunes, at dusk.",
  "tunisia/12.jpg": "Bougainvillea over a white wall in Sidi Bou Said.",
  "tunisia/13.jpg": "The marina below Sidi Bou Said.",
  "tunisia/14.jpg": "On the wall above the bay, with a mint tea.",

  // Singapore.
  "singapore/01.jpg": "The Rain Vortex at Jewel, the first thing off the plane.",
  "singapore/02.jpg": "New Year's Eve at the top of Marina Bay Sands, tiara on.",
  "singapore/03-w.jpg": "The bay from the top of Marina Bay Sands, waiting on midnight.",
  "singapore/04-w.jpg": "All four of us under the waterfall in the Cloud Forest.",
  "singapore/05.jpg": "A stream through the ferns, inside the Cloud Forest.",
  "singapore/06-w.jpg": "Marina Bay Sands and the Supertrees, through the Cloud Forest glass.",

  // Saudi Arabia.
  "saudi-arabia/01.jpg": "Sunset on the dunes, barefoot and turning round for the photo.",
  "saudi-arabia/02-w.jpg": "On top of a dune, with nothing else for miles.",
  "saudi-arabia/03.jpg": "Footprints in red sand, everyone in white trousers for some reason.",
  "saudi-arabia/04.jpg": "Archery at the desert camp, after dark.",
  "saudi-arabia/05.jpg": "A white falcon, perched on the glove.",
  "saudi-arabia/06.jpg": "Qasr al-Farid at Hegra, the lone tomb cut from one rock.",
  "saudi-arabia/07.jpg": "In a tomb doorway at Hegra, under the eagle the Nabataeans carved there.",
  "saudi-arabia/08.jpg": "Sandstone and a mackerel sky, around Hegra.",
  "saudi-arabia/09.jpg": "The pool at the resort, under the cliffs.",

  // Victoria Falls.
  "victoria-falls/01-w.jpg": "Loretta's Coffee and Smoothie Caravan, in town.",
  "victoria-falls/02.jpg": "The falls from the Zimbabwe side, with the spray coming off the gorge.",
  "victoria-falls/03-w.jpg": "Sunset over the waterhole from the Victoria Falls Safari Lodge.",
  "victoria-falls/04.jpg": "High tea at the Victoria Falls Hotel: scones, sandwiches and red macarons.",
  "victoria-falls/05.jpg": "The hotel lawn, with the spray and the bridge out past the trees.",

  // Quito.
  "quito/01.jpg": "Holding up the globe at Mitad del Mundo, one foot either side of the line.",
  "quito/02.jpg": "In the heart at the foot of the monument.",
  "quito/03-w.jpg": "0° 0' 0\", pointing right at it.",
  "quito/04-w.jpg": "At the big letters, with half of Quito's teenagers.",
  "quito/05.jpg": "Standing on the cacao map of Ecuador.",
  "quito/06-w.jpg": "A llama, unimpressed by the selfie.",
  "quito/07.jpg": "A beer with a monk who had already started.",
  "quito/08.jpg": "Crudo in a yellow chilli sauce.",

  // Seoul.
  "seoul/01.jpg": "The Gangnam Style sculpture, two giant gold fists.",
  "seoul/02-w.jpg": "Under the shelves at Starfield Library in COEX.",
  "seoul/03.jpg": "A machine matching my foundation shade at Amore Seongsu. It went with 19C1.",
  "seoul/04.jpg": "Every angle of the face, measured to the decimal.",
  "seoul/05.jpg": "The aqua facial, from inside the bubble.",
  "seoul/06.jpg": "In hanbok at Gyeongbokgung, which gets you in free.",
  "seoul/07.jpg": "Duck on a chilli cream pasta, and beef on the bone.",
  "seoul/08.jpg": "Dumplings, kalguksu and cold spicy noodles at Myeongdong Kyoja.",
  "seoul/09.jpg": "Next to a Stanley cup taller than me.",

  // Reykjavik.
  "reykjavik/01.jpg": "Hallgrímskirkja at blue hour, with snow still on the ground.",
  "reykjavik/02.jpg": "In the Blue Lagoon, with the steam coming off the lava field.",
  "reykjavik/03.jpg": "Gullfoss, mostly frozen.",
  "reykjavik/04.jpg": "Arms out at the bottom of Skógafoss, in the spray.",
  "reykjavik/05.jpg": "Quad bikes out across the black sand.",
  "reykjavik/06.jpg": "Stepping out of the plane wreck at Sólheimasandur.",
  "reykjavik/07-w.jpg": "Both of us in the orange suits, on the black beach.",

  // Malta.
  "malta/01.jpg": "Valletta's closed balconies, all the way down the hill.",
  "malta/02.jpg": "By the palm and the monument, next to the church portico in Valletta.",
  "malta/03.jpg": "Calamari, burrata and white wine with ice in it, for lunch at Taste in Valletta.",
  "malta/04.jpg": "The plate at Villa Bologna.",
  "malta/05.jpg": "Under the cliffs on the boat day, with the water going green.",
  "malta/06.jpg": "Off the boat and into the deep blue.",
  "malta/07.jpg": "Outside Andrew's Bar, est. 1909.",
  "malta/08.jpg": "Three pizzas and a bowl of potatoes at Lubelli in St George's Bay, near the InterContinental where we stayed.",
  "malta/09.jpg": "Sunset over the bay.",

  // Madeira.
  "madeira/01.jpg": "The toboggan run down from Monte, with the photos to prove it.",
  "madeira/02.jpg": "Chicken, rice, chips and a fried egg at Restaurante Alta Vista. The chicken was dry, but the sangria and the views were amazing, and it was very local. Glad we went.",
  "madeira/03.jpg": "In the back of the jeep, on the day out to the north.",
  "madeira/04.jpg": "The town hall on Praça do Município, in Funchal.",
  "madeira/05.jpg": "Sunrise on Pico do Arieiro, above the cloud.",
  "madeira/06.jpg": "The Botanical Garden, with Funchal and the sea below.",

  // Switzerland.
  "switzerland/01.jpg": "Coffee in an old red gondola, number 48.",
  "switzerland/02.jpg": "A bowl of momos, with the chilli on the side.",
  "switzerland/03-w.jpg": "Across the Rhône in Geneva, on a grey day.",

  // Vienna.
  "vienna/01.jpg": "St Stephen's Cathedral, and its tiled roof.",
  "vienna/02.jpg": "Three of us under the spire of St Stephen's.",
  "vienna/03-w.jpg": "In front of the Hofburg, on the walk through the grounds.",
  "vienna/04.jpg": "Sat in front of a Lichtenstein bedroom.",
  "vienna/05-w.jpg": "The sausage stop at Leo's Würstelstand.",
  "vienna/06.jpg": "Strudel and a coffee with ice cream in it, at Café Hawelka.",
  "vienna/07.jpg": "A kebab for the road, with the whole counter smiling.",

  // Budapest.
  "budapest/01-w.jpg": "At Fisherman's Bastion, with a paper cutout along for the trip.",
  "budapest/02.jpg": "Up on Castle Hill, with Pest and the Danube behind.",
  "budapest/03.jpg": "Prosecco on the cruise, past the Parliament lit up.",
  "budapest/04.jpg": "Arms out in the outdoor pool at Széchenyi.",
  "budapest/05-w.jpg": "In the water at the baths.",
  "budapest/06.jpg": "A drink at For Sale Pub, under the notes on every wall.",

  // Copenhagen.
  "copenhagen/01-w.jpg": "Nyhavn, with the coloured houses behind.",
  "copenhagen/02-w.jpg": "Mid-air on the trampolines set into the pavement.",
  "copenhagen/03.jpg": "A tray of cinnamon pastries.",
  "copenhagen/04.jpg": "The spire of the Church of Our Saviour, the one you climb from outside.",
  "copenhagen/05-w.jpg": "From the top of Our Saviour, over the red roofs.",
  "copenhagen/06-w.jpg": "Christiania, where the houses are painted top to bottom.",
  "copenhagen/07.jpg": "Brisket, sausage, ribs, slaw and mac and cheese at WarPigs, with cheesecake after.",
  "copenhagen/08.jpg": "Sat on the white lines at Superkilen.",
  "copenhagen/11.jpg": "The burger at Gasoline Grill.",

  // Paris.
  "paris/01.jpg": "The chocolate mousse at Chez Janou, served by the scoop.",
  "paris/02.jpg": "On the grass below Sacré-Coeur.",
  "paris/03.jpg": "In the Jardin du Luxembourg, with the palace behind.",
  "paris/04-w.jpg": "In front of Starry Night Over the Rhône, at the Musée d'Orsay.",
  "paris/05.jpg": "A glass of white at Bar du Marché.",
  "paris/06.jpg": "Roast chicken, gratin, mash and a green salad.",
  "paris/07.jpg": "Rigatoni with morels in a cream sauce.",
  "paris/08.jpg": "A baguette, a croissant and a flan, for the train.",
  "paris/09.jpg": "The Eiffel Tower from the Trocadéro.",

  // Berlin.
  "berlin/01.jpg": "A vegetable kebab with feta and roast potatoes at Rüyam Gemüse Kebab.",
  "berlin/02.jpg": "Between the stelae at the Memorial to the Murdered Jews of Europe.",
  "berlin/03.jpg": "The Brandenburg Gate, with the Quadriga on top.",
  "berlin/04.jpg": "Curry at the Wall, and the Welt balloon behind it.",
  "berlin/05.jpg": "All in black in the lift, before going out.",
  "berlin/06.jpg": "The walk home from the club.",
  "berlin/07-w.jpg": "A kebab outside KitKat, bunny ears still on.",
  "berlin/08.jpg": "The Fraternal Kiss, at the East Side Gallery.",
  "berlin/09.jpg": "Two pizzas and two espresso martinis at 60 Seconds to Napoli.",

  // Krakow.
  "krakow/01.jpg": "Pierogi with fried onions, under the notes on the wall.",
  "krakow/02.jpg": "Make pierogi, not war.",
  "krakow/03.jpg": "The memorial plaque at Auschwitz-Birkenau.",
  "krakow/04.jpg": "The Barbican, the old gate into the city.",
  "krakow/05.jpg": "Pijarska Street, under the bridge to the Czartoryski Museum.",
  "krakow/06.jpg": "By the old city walls.",
  "krakow/07.jpg": "Kielbasa, skewers and pork knuckle on the grill.",

  // Tuscany.
  "tuscany/01.jpg": "Holding up the Leaning Tower, as required.",
  "tuscany/02-w.jpg": "Coffee in hand by the Baptistery and the Duomo in Pisa.",
  "tuscany/03.jpg": "The terrace at the villa, with the cypresses and the hills.",
  "tuscany/04.jpg": "Two trays of cheese, salami, prosciutto and fruit.",
  "tuscany/05.jpg": "A walk between the vineyards.",
  "tuscany/06.jpg": "A hill town above the vines and olive groves.",
  "tuscany/07.jpg": "Dressed in white for dinner, under the arches.",
  "tuscany/08.jpg": "Three of us at the end of dinner, glasses still full.",
  "tuscany/09.jpg": "The Principe di Piemonte in Viareggio, lit up at dusk.",

  // Amsterdam.
  "amsterdam/01.jpg": "Self-Portrait with Grey Felt Hat, at the Van Gogh Museum.",
  "amsterdam/02.jpg": "A drink in the sun on Eerste Sweelinckstraat, in De Pijp.",
  "amsterdam/03.jpg": "Lasagna, steak and a burger at Buurtcafé De Tros.",
  "amsterdam/04.jpg": "On the canal boat, drinks in hand.",
  "amsterdam/05-w.jpg": "Gabled houses and houseboats, from the water.",
  "amsterdam/06.jpg": "Boats tied up along a canal, under the trees.",
  "amsterdam/07.jpg": "Poffertjes under a pile of icing sugar, at the Pancake Bakery.",
  "amsterdam/08.jpg": "A stroopwafel outside Hans Egstorf. Messy and not that tasty, so skip it.",

  // Ireland.
  "ireland/01.jpg": "Pints at the window, looking out over Dublin from the Guinness Storehouse.",
  "ireland/02.jpg": "Four pints and four faces painted for the weekend.",
  "ireland/03-w.jpg": "Shamrocks on our faces, under the green lights.",
  "ireland/04-w.jpg": "Two sours in a dark old bar.",
  "ireland/05.jpg": "The Temple Bar on St Patrick's Day, shamrocks up and the street full.",
  "ireland/06-w.jpg": "Four of us outside the Temple Bar, in the thick of it.",
  "ireland/07-w.jpg": "A pint inside the Temple Bar, under the leprechaun and the bunting.",
  "ireland/08-w.jpg": "The Cliffs of Moher, in a wind that did not let up.",
  "ireland/09.jpg": "Upside down, kissing the Blarney Stone.",
  "ireland/10-w.jpg": "The grounds at Blarney, in the sun.",
  "ireland/11.jpg": "Blarney House, across the lawn.",
  "ireland/12-w.jpg": "In front of Blarney House.",
  "ireland/13.jpg": "A pie with mash and slaw, in a box.",

  // Mallorca.
  "mallorca/01.jpg": "The pool, with the Tramuntana behind the palms.",
  "mallorca/02-w.jpg": "Late sun on the beach at Port de Sóller.",
  "mallorca/03.jpg": "Off the little plane from Mallorca.",
  "mallorca/04.jpg": "The giant rabbit outside Tantra Ibiza.",
  "mallorca/05.jpg": "In crochet, at lunch by the sea.",
  "mallorca/06.jpg": "If lost, return to Emma. If lost, return to Lexie.",

  // Cologne and Düsseldorf.
  "cologne-dusseldorf/01.jpg": "At Da Clà.",
  "cologne-dusseldorf/02.jpg": "At Higher Coffee Roastery.",
  "cologne-dusseldorf/03.jpg": "The Christmas market at Cologne Cathedral.",
  "cologne-dusseldorf/04-w.jpg": "At the Cologne Cathedral market.",
  "cologne-dusseldorf/05.jpg": "Dinner at Da Clà.",
  "cologne-dusseldorf/06.jpg": "The Cologne Cathedral market.",
  "cologne-dusseldorf/07-w.jpg": "Pregaming at Lylan's apartment.",
  "cologne-dusseldorf/08.jpg": "At Brauerei Kürzer.",

  // Lisbon.
  "lisbon/01-w.jpg": "Dom João I on horseback in Praça da Figueira, with a gull on his helmet.",
  "lisbon/02-w.jpg": "The wave paving in Rossio, in front of the National Theatre.",
  "lisbon/03-w.jpg": "A red tram under the Rua Augusta Arch, in Praça do Comércio.",
  "lisbon/04.jpg": "Bairro Alto at night, under the streamers.",
  "lisbon/05-w.jpg": "At the gate of Pena Palace, in the Sintra fog.",
  "lisbon/06.jpg": "Walking up to the yellow towers at Pena.",
  "lisbon/07.jpg": "The striped spire and the red clock tower at Pena.",
  "lisbon/08.jpg": "Tiles, yellow walls and the dome, from the ramparts.",
  "lisbon/09.jpg": "Two of us in a window, framed by blue and white tiles.",
  "lisbon/10-w.jpg": "Azulejos up close.",

  // Edinburgh. These are from the day-two Highlands tour.
  "edinburgh/01.jpg": "Snow on the hills above Loch Tulla, as the light went.",
  "edinburgh/02.jpg": "Under the Three Sisters in Glencoe.",
  "edinburgh/03.jpg": "On the bridge at Fort Augustus, at the bottom of Loch Ness.",

  // Brussels.
  "brussels/01.jpg": "Manneken Pis, dressed as a customs officer that day.",
  "brussels/02.jpg": "The Church of Sainte-Catherine, on a grey morning.",
  "brussels/03.jpg": "A Liège waffle, warm and in a napkin.",
  "brussels/04.jpg": "Two cones of frites, sauce on top.",
  "brussels/05.jpg": "On St Michael's Bridge in Ghent, with the church behind.",

  // Helsinki.
  "helsinki/01.jpg": "Warming up by the fire at Löyly, between saunas.",
  "helsinki/02.jpg": "Climbing out of the Baltic, still smiling somehow.",
  "helsinki/03.jpg": "On the cathedral steps above the Christmas market in Senate Square.",
  "helsinki/04.jpg": "A pie from the market, with sour cream and pomegranate.",
  "helsinki/05.jpg": "Sausages over the fire at Cafe Regatta.",

  // Tallinn.
  "tallinn/01.jpg": "Under the Christmas tree in Town Hall Square.",
  "tallinn/02.jpg": "Choosing at a glögi stall, below the Town Hall.",
  "tallinn/03-w.jpg": "Two cups of hot glögi.",
  "tallinn/04.jpg": "Buns and a black coffee.",
  "tallinn/05.jpg": "Craning up at St Olaf's Church.",
  "tallinn/06.jpg": "A very large beer.",

  // Stockholm.
  "stockholm/01-w.jpg": "The Riksdag and Riddarholmen, from the water by Norrbro.",
  "stockholm/02.jpg": "Down a Gamla Stan street to the water.",
  "stockholm/03.jpg": "The Frithiof steamboat, flags up in the evening sun.",
  "stockholm/04.jpg": "Three of us by the steamboats on the quay.",
  "stockholm/05.jpg": "Four faces in the cutout at ABBA The Museum.",
  "stockholm/06.jpg": "Ring Ring, and the red phone only ABBA can call.",
  "stockholm/07.jpg": "Out in Södermalm, the four of us.",
  "stockholm/08.jpg": "In a 1907 doorway, on the way home.",
  "stockholm/09.jpg": "The late-night Max burger stop.",

  // Tromsø.
  "tromso/01.jpg": "A cinnamon bun and two flat whites.",
  "tromso/02.jpg": "Under the northern lights, out in the snow.",
  "tromso/03.jpg": "The aurora right overhead, with the tour bus parked up.",
  "tromso/04.jpg": "A faint green glow over the fjord.",
  "tromso/05-w.jpg": "The lights over the water and the snowy hills.",
  "tromso/06.jpg": "Inside the boat on the fjord trip.",
  "tromso/07.jpg": "On deck under the Norwegian flag.",
  "tromso/08.jpg": "Arms out in front of the Arctic Cathedral.",
  "tromso/09.jpg": "Saying hello at the husky kennels.",
  "tromso/10.jpg": "Two of the team, before the run.",
  "tromso/11.jpg": "On the sled, mid-run.",

  // Maine.
  "maine/01.jpg": "An iced matcha from Matcha Mood, on the brick pavements of Portland.",
  "maine/02.jpg": "Three lobster rolls, fried clams, fries and Cape Cod chips.",
  "maine/03.jpg": "Pink granite and pines along the Acadia shore.",
  "maine/04.jpg": "Popovers and strawberry jam at Jordan Pond House.",
  "maine/05.jpg": "Up the Beehive Trail, with the forest and the fog below.",
  "maine/06-w.jpg": "Above Sand Beach, on a grey day.",
  "maine/07-w.jpg": "Ice cream on the Bar Harbor village green.",
  "maine/08.jpg": "A whole blueberry pie, in the box.",
  "maine/09-w.jpg": "The L.L.Bean Bootmobile, in Freeport.",
  "maine/10-w.jpg": "The rocks at Ogunquit, in the evening.",
  "maine/11-w.jpg": "Round the cove, as the light went gold.",
  "maine/12.jpg": "One more lobster roll and fries, before home.",

  // Nashville.
  "nashville/01-w.jpg": "Jumping on the lawn in front of the library at Vanderbilt.",
  "nashville/02-w.jpg": "Wings, brisket, ribs and pulled pork at Edley's.",
  "nashville/03.jpg": "Cowboy hats on, out on Broadway.",
  "nashville/04.jpg": "Lower Broadway at night, in the middle of the road.",
  "nashville/05-w.jpg": "White hats and boots, piling out of the party bus.",
  "nashville/06-w.jpg": "Pontoons tied up together, out on the lake.",

  // New York.
  "new-york/01.jpg": "Two slices in a box, a red and a white with ricotta.",
  "new-york/02.jpg": "Tennis at the Hudson River Park courts, with One World Trade behind.",
  "new-york/03.jpg": "Everything bagels, with cream cheese, avocado and a lot of melted cheese.",
  "new-york/04.jpg": "A cheeseburger with pickles on the side.",
  "new-york/05.jpg": "Lower Manhattan from a rooftop, as the lights came on.",
  "new-york/06.jpg": "The Rockefeller Center tree, presents in hand.",
  "new-york/07.jpg": "Diner brunch for the table: a pancake, hash browns and a fried chicken sandwich.",
  "new-york/08.jpg": "Scones split with jam and butter, coffee on the side.",
  "new-york/09.jpg": "Egg, cheese and avocado, cut in half.",
  "new-york/10.jpg": "Cheering on the marathon in Brooklyn, sign in hand.",
  "new-york/11.jpg": "The Manhattan Bridge from Washington Street in Dumbo.",
  "new-york/12-w.jpg": "A Mets game at Citi Field as the sun went down.",
  "new-york/13.jpg": "Five espresso martinis before dinner.",
  "new-york/14-w.jpg": "After a solidcore class.",
  "new-york/15.jpg": "One World Trade from a rooftop pool bar.",
  "new-york/16.jpg": "Off to catch a train at Moynihan Train Hall.",
  "new-york/17.jpg": "Getting on a boat at the Brooklyn Bridge Park marina.",
  "new-york/18-w.jpg": "Lemonade at a wood-fired pizza stall.",
  "new-york/19.jpg": "Billionaires' Row from the top of Rockefeller Center.",
  "new-york/20.jpg": "Birthday afternoon tea at Alice's Tea Cup.",
  "new-york/21-w.jpg": "A cooking class at Taste Buds Kitchen.",
  "new-york/22.jpg": "Crossing Seventh Avenue by Rosie O'Grady's.",
  "new-york/23.jpg": "Bottle service at Hotel Chantelle.",
  "new-york/24.jpg": "Tea at the Palm Court in the Plaza.",

  // Miami.
  "miami/01-w.jpg": "Pink clouds over the beach, as the sun went.",
  "miami/02.jpg": "Barefoot on the sand at dusk.",
  "miami/03-w.jpg": "Six of us piled onto a beach cabana.",
  "miami/04.jpg": "Pizza at La Leggenda Pizzeria.",
  "miami/05.jpg": "Dinner at the Versace Mansion. You can skip it completely.",
  "miami/06.jpg": "Brickell lit up below, from a window high above it.",
  "miami/07.jpg": "Flames and smoke over the dance floor.",
  "miami/08.jpg": "LIV Miami.",
  "miami/09.jpg": "Dressed up by the pool, at the end of the night.",

  // Charleston.
  "charleston/01.jpg": "On the porch above the dunes, before going out.",
  "charleston/02.jpg": "Two scoops in a charcoal cone.",
  "charleston/03-w.jpg": "On the party bus, tiara on.",

  // Berkshires.
  "berkshires/01.jpg": "On a blue velvet sofa in the inn's sitting room.",
  "berkshires/02.jpg": "Frankie says: don't be upsetti, eat some spaghetti.",
  "berkshires/03-w.jpg": "A cider and wine flight, with the cans lined up behind.",

  // London.
  "london/01.jpg": "St Pancras.",
  "london/02-w.jpg": "Outside the British Museum.",
  "london/03.jpg": "The Swing, at the Wallace Collection.",
  "london/04.jpg": "Lined up by a phone box, under the Edith Cavell memorial.",
  "london/05.jpg": "The Devil Wears Prada, at the Dominion.",
  "london/06-w.jpg": "The Leake Street graffiti tunnel.",
  "london/07.jpg": "Tower Bridge, from the river walk by City Hall.",
  "london/08.jpg": "A boat party passing Tower Bridge.",
  "london/09-w.jpg": "The Shard and the City.",
  "london/10.jpg": "The pastel houses of Notting Hill.",
  "london/11.jpg": "Walking down Primrose Hill.",
  "london/12.jpg": "Crossing Abbey Road.",
  "london/14-w.jpg": "A pedalo on the Serpentine.",
  "london/15.jpg": "10 Cases, an incredible wine bar with even better steak frites.",
  "london/17.jpg": "A day at the cricket.",
  "london/18.jpg": "Above the crowds at Wimbledon.",
  "london/19-w.jpg": "Zach Bryan at the Tottenham Hotspur Stadium.",
  "london/23.jpg": "Narrowboats at Little Venice.",
  "london/24.jpg": "The boating lake in Regent's Park.",
  "london/25.jpg": "A rainbow over Regent's Canal.",
  "london/26.jpg": "The Albert Memorial, in Kensington Gardens.",
  "london/27-w.jpg": "Afternoon tea at Candella Tea Room.",
  "london/28.jpg": "The Designer Maker User wall at the Design Museum.",
  "london/29.jpg": "A pastry from Portobello Road Market.",
  "london/30.jpg": "A painted door on Columbia Road.",
  "london/31.jpg": "At the Brick Lane Vintage Market.",
  "london/32.jpg": "The Rosetta Stone, at the British Museum.",
  "london/33.jpg": "Pastries at The Dusty Knuckle.",

  // Cambridge.
  "cambridge/01.jpg": "Punting on the Cam, coffee in hand.",
  "cambridge/02.jpg": "At a Cambridge formal.",
  "cambridge/03-w.jpg": "A selfie in the college court, before dinner.",
  "cambridge/04.jpg": "The Cam along the Backs.",
  "cambridge/05.jpg": "In Trinity's Great Court.",
  "cambridge/06.jpg": "Nevile's Court at Trinity, with the Wren Library behind.",
  "cambridge/07.jpg": "In front of the Gibbs Building at King's.",
  "cambridge/08.jpg": "On the bridge at St John's.",
  "cambridge/09.jpg": "King's College Chapel, from the Backs.",
  "cambridge/10.jpg": "Punting from the Mill Pond.",
  "cambridge/11.jpg": "A drink under one of the bridges on the Cam.",
  "cambridge/12.jpg": "Off the train at Cambridge.",
  "cambridge/13.jpg": "Up the Chimney, the walled path into Jesus College.",
  "cambridge/14.jpg": "Outside the gatehouse at Jesus.",
  "cambridge/15.jpg": "In my gown on the lawn at Jesus.",
  "cambridge/16-w.jpg": "Drinks on the lawn before the formal.",
  "cambridge/17.jpg": "Hall at Jesus, set for the formal.",
  "cambridge/18.jpg": "Pudding at the formal.",
  "cambridge/19-w.jpg": "Back outside after dinner.",
  "cambridge/20.jpg": "Jesus College Chapel.",
  "cambridge/21.jpg": "The court at sunset.",
  "winchester/01.jpg": "Walking into the centre of Winchester.",
  "winchester/02.jpg": "The River Itchen, along the Weirs.",
  "winchester/03.jpg": "The Wykeham Arms.",
  "whitstable/01.jpg": "The high street in Whitstable.",
  "whitstable/02.jpg": "Snacks to start at The Sportsman.",
  "whitstable/03.jpg": "The risotto course at The Sportsman.",
  "whitstable/04.jpg": "Lunch at The Sportsman.",
  "whitstable/05.jpg": "Fish under shaved truffle, at The Sportsman.",
  "whitstable/06.jpg": "A soufflé to finish.",
  "whitstable/07.jpg": "With The Sportsman cookbook.",

  // United Kingdom.
  "united-kingdom/01.jpg": "Walking the shingle under the Seven Sisters.",
  "united-kingdom/02.jpg": "The Radcliffe Camera in Oxford.",
  "united-kingdom/03-w.jpg": "Outside the Bodleian in Oxford.",
  "oxford/01.jpg": "The Radcliffe Camera.",
  "oxford/02-w.jpg": "Outside the Bodleian.",

  // Cardiff.
  "cardiff/01.jpg": "Castle Arcade, under the glass roof.",
  "cardiff/02-w.jpg": "The big wheel at Cardiff Bay, under a grey sky.",
  "cardiff/03-w.jpg": "A round of shots, limes at the ready.",
  "cardiff/04-w.jpg": "Cardiff Arms Park, with the teams warming up.",
  "cardiff/05-w.jpg": "Pints at the rail at Cardiff Arms Park.",

  // Dover, Vermont.
  "dover/01.jpg": "The road past the house, with Mount Snow behind.",
  "dover/02.jpg": "Lunch out on the deck, in full sun.",
  "dover/03.jpg": "Everyone in pink, on the lawn.",
  "dover/04.jpg": "A conga line along the deck.",
  "dover/05-w.jpg": "Setting up the cups on the deck.",
  "dover/06.jpg": "Burgers, corn, and every salad going.",
  "dover/07.jpg": "A plate of heirloom tomato, kale salad and pasta.",
  "dover/08-w.jpg": "Dinner on the deck as the sun went behind the hills.",
  "dover/09.jpg": "A s'more to finish.",

  // Cotswolds.
  "cotswolds/01.jpg": "Napping on the train out of Paddington.",
  "cotswolds/02.jpg": "Martha's Coffee House in Moreton-in-Marsh. Amazing, with a different scone flavour every day. This one was funfetti.",
  "cotswolds/03.jpg": "Croissant, scones and a teapot at Martha's.",
  "cotswolds/04.jpg": "Cute vintage shopping, with a light read.",
  "cotswolds/05.jpg": "Under the bunting, in a courtyard of shops.",
  "cotswolds/06.jpg": "The Cotswold Shop, in Bourton-on-the-Water.",
  "cotswolds/07.jpg": "The model village. I love miniatures so I got a kick out of it, but honestly it's not worth it.",
  "cotswolds/08-w.jpg": "The river through Bourton-on-the-Water.",
  "cotswolds/09.jpg": "At Estelle Manor.",
  "cotswolds/10.jpg": "The shooting range at Estelle Manor.",
  "cotswolds/11.jpg": "Drinks in the bar at Cowley Manor Experimental.",
  "cotswolds/12.jpg": "A mirror selfie at Cowley Manor.",
  "cotswolds/13.jpg": "Breakfast at Cowley Manor.",
  "cotswolds/14.jpg": "Cowley Manor Experimental.",
  "cotswolds/15.jpg": "Cowley Manor, across the lake.",
  "cotswolds/16.jpg": "The lake path at Cowley Manor.",
  "cotswolds/17.jpg": "In a robe, on the way to the spa at Cowley Manor.",

  // Sunday roasts, in the order they were eaten.
  "sunday-roasts/01.jpg": "The Albion, Islington.",
  "sunday-roasts/02.jpg": "The Flask, Hampstead.",
  "sunday-roasts/03.jpg": "Larrick, Lisson Grove.",
  "sunday-roasts/04.jpg": "Elgin, Maida Vale.",
  "sunday-roasts/05-w.jpg": "Mall Tavern, Notting Hill Gate.",
  "sunday-roasts/06.jpg": "Cadogan Arms, Chelsea.",
  "sunday-roasts/07.jpg": "Hereford Arms, South Kensington.",
  "sunday-roasts/08.jpg": "Duke of Wellington, Marylebone.",
  "sunday-roasts/09.jpg": "No. Fifty Cheyne, Chelsea.",
  "sunday-roasts/10.jpg": "Hollywood Arms, Chelsea.",
  "sunday-roasts/11.jpg": "The Cleveland Arms, Paddington.",
  "sunday-roasts/12.jpg": "The Royal Oak, Bethnal Green.",
  "sunday-roasts/13.jpg": "The Duke of Clarence, South Kensington.",
  "sunday-roasts/14.jpg": "Bridge House, Little Venice.",
  "sunday-roasts/15.jpg": "Hereford Arms, South Kensington.",
  "sunday-roasts/16.jpg": "Blacklock, Carnaby.",
  "sunday-roasts/17.jpg": "The George, Fitzrovia.",
  "sunday-roasts/18.jpg": "The Devonshire, Soho.",
  "sunday-roasts/19-w.jpg": "Camberwell Arms, Camberwell.",
  "sunday-roasts/20-w.jpg": "Prince Alfred, Maida Vale.",
  "sunday-roasts/21-w.jpg": "Ladbroke Arms, Kensington.",
  "sunday-roasts/22-w.jpg": "Crown & Anchor, Eastbourne.",
  "sunday-roasts/23-w.jpg": "The Parakeet, Kentish Town.",
  "sunday-roasts/24-w.jpg": "The Holland, Notting Hill.",
  "sunday-roasts/25-w.jpg": "The Mitre, Notting Hill.",
  "sunday-roasts/26-w.jpg": "The Cavendish, Marylebone.",
  "sunday-roasts/27-w.jpg": "The Surprise, Chelsea.",
  "sunday-roasts/28-w.jpg": "The Pig & Butcher, Islington.",
  "sunday-roasts/29-w.jpg": "The Portman, Marylebone.",
  "sunday-roasts/30-w.jpg": "Hunter's Moon, South Kensington.",
  "sunday-roasts/31-w.jpg": "The Pig's Ear, Chelsea.",
  "sunday-roasts/32-w.jpg": "Fat Badger, Notting Hill.",
  "sunday-roasts/33-w.jpg": "Carlton Tavern, Maida Vale.",
  "sunday-roasts/34-w.jpg": "The Clifton NW8, Maida Vale.",
  "sunday-roasts/35-w.jpg": "The Horseshoe, Hampstead.",

  // Joshua Tree, Big Bear and LA.
  "joshua-tree/01.jpg": "Sunrise on the Arch Rock Trail.",
  "joshua-tree/02-w.jpg": "Arch Rock.",
  "joshua-tree/03.jpg": "Heart Rock.",
  "joshua-tree/04.jpg": "The giant cowboy at The Station.",
  "joshua-tree/05.jpg": "At Crossroads Cafe.",
  "joshua-tree/06.jpg": "The World Famous Crochet Museum.",
  "joshua-tree/07-w.jpg": "Sunset at Keys View.",
  "joshua-tree/08-w.jpg": "Sunrise along Desert Queen Mine Road.",
  "joshua-tree/09-w.jpg": "The Desert Queen Mine Trail.",
  "joshua-tree/10.jpg": "Skull Rock.",
  "joshua-tree/11-w.jpg": "Mane Street in Pioneertown.",
  "joshua-tree/12.jpg": "The picnic from The Dez at Hidden Valley.",
  "joshua-tree/13-w.jpg": "Sunset at Hidden Valley.",
  "joshua-tree/14-w.jpg": "Sunrise on the Barker Dam Nature Trail.",
  "joshua-tree/15-w.jpg": "Big Bear Lake from Snow Summit.",
  "joshua-tree/16-w.jpg": "The chairlift at Snow Summit.",
  "joshua-tree/17-w.jpg": "The dock on Big Bear Lake.",
  "joshua-tree/18.jpg": "Salt & Straw on Larchmont Boulevard.",
  "joshua-tree/19-w.jpg": "Dinner at Jon & Vinny's.",
  "joshua-tree/20.jpg": "Brunch at Zinqué.",
  "joshua-tree/21-w.jpg": "Newport Harbor from Via Lido.",
  "joshua-tree/22-w.jpg": "Pacific Park on Santa Monica Pier.",
};

export type Photo = { src: string; alt: string; caption?: string; wide?: boolean };

const byKey = (() => {
  const map = new Map<string, Photo[]>();
  for (const path of Object.keys(files).sort()) {
    const match = path.match(/photos\/([^/]+)\/([^/]+)$/);
    if (!match) continue;
    const [, key, file] = match as unknown as [string, string, string];
    const caption = CAPTIONS[`${key}/${file}`];
    const photo: Photo = {
      src: files[path]!,
      alt: caption ?? "",
      ...(caption ? { caption } : {}),
      ...(/-w\.[a-z]+$/i.test(file) ? { wide: true } : {}),
    };
    const list = map.get(key);
    if (list) list.push(photo);
    else map.set(key, [photo]);
  }
  return map;
})();

export function photosFor(key: string | undefined): Photo[] {
  if (!key) return [];
  return byKey.get(key) ?? [];
}
