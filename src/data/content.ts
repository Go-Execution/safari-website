export const SITE = {
  name: 'Safari Knight Tours',
  phone: '+1 443 864 0098 / +267 75217122',
  phoneHref: 'tel:+14438640098',
  secondaryPhone: '+267 75217122',
  secondaryPhoneHref: 'tel:+26775217122',
  email: 'info@safariknight.co.bw',
  address: 'Regus, Gaborone The Hub, iTowers Ground & First Floor, CBD, Gaborone, Botswana',
  logo: '/assets/images/logo/safarilogo-01.png',
  baseUrl: 'https://www.safariknight.co.bw/assets/images/',
};

export interface ItineraryDay {
  day: string;
  title?: string;
  text: string;
  highlights?: string;
  meals?: string;
}

export interface Package {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  duration: string;
  price: string;
  priceNote?: string;
  heroImage: string;
  gallery: string[];
  accommodation?: string;
  meals?: string;
  highlights?: string[];
  note?: string;
  overview: string;
  itinerary: ItineraryDay[];
}

export const packages: Package[] = [
  {
    slug: '10-day-camping-okavango-delta',
    name: '10 Day Camping In Okavango Delta',
    shortName: '10 Day Camping',
    category: 'Mobile Camping Safari',
    duration: '10 Days',
    price: 'From $4565',
    priceNote: 'Indicative price — final cost depends on season and customisation.',
    heroImage: '/assets/images/packages/mobile-camping-safari.jpg',
    gallery: [
      '/assets/images/packages/mobile-camping-safari.jpg',
      'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1200&q=80',
    ],
    accommodation: 'Budget camping, inside the Okavango Delta',
    meals: 'Lunch & dinner included (breakfast not included). All drinks included — premium wines & liquors may be excluded.',
    overview:
      'A ten-day immersive camping safari deep into the Okavango Delta and Moremi Game Reserve, travelling by mokoro and 4x4 to reach the heart of Botswana\'s wilderness.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Maun → Okavango Delta',
        text: "You'll be picked up at 7:45 am from the hotel/guest house of your choice or Maun Airport. You'll be transferred by motor boat or 4X4 transfer to the Mokoro Station where you will be met by a professional guide. Have a short briefing about your trip then board your mokoro and travel along the channels of the Okavango Delta to the camp on one of the many islands of the Delta. Before reaching your camping destination, you would have spent some hours seeing the beauty and vastness of the Delta. Upon arrival, the staff set up the camp while your chef is preparing lunch. Later in the afternoon, you'll enjoy a game walk or mokoro cruise. Note that you will decide with your professional guide whether you will do a game walk or take a mokoro cruise. Afterwards, you'll return to the camp where dinner is served.",
      },
      {
        day: 'Day 2',
        title: 'Okavango Delta',
        text: "You'll wake up early at around 6:30 am for coffee/tea, cereal and rusks. Then depart on a 4-hour early morning game walk. Return at around 10:00 am for a hearty brunch. You'll then relax in camp or ask your guides to take you for a swim depending on the season of the year. In the afternoon, enjoy a mokoro cruise to experience the other parts of the Okavango Delta. Later on, return to the camp where dinner is served.",
      },
      {
        day: 'Day 3',
        title: 'Okavango Delta → Moremi Game Reserve',
        text: "In the morning, you will have breakfast while the staff takes down the camp. Immediately after breakfast, you will board your mokoro to the Mokoro station, where you will be picked up by either a vehicle or motor boat depending on the water level. Upon arrival, a game drive vehicle will pick you up from the boat station; you will be given 1 hour in town to buy what you want. After a short shopping, you will depart to Moremi Game Reserve. Upon arrival, the camp will be set, and staff will direct you to your camping tents. After a short while, you will have lunch and then go for a siesta. After the siesta, you can have tea and resume your afternoon game drive within the park. Drive back to the camp after your afternoon game drive, enjoying a fresh shower and then dinner will be served. The time to go to bed will be determined by the last guest.",
      },
      {
        day: 'Day 4–6',
        title: 'Moremi Game Reserve',
        text: "You'll wake up early in the morning, have a quick shower and breakfast then resume your game drive within the park. Afterwards, come back to the camp. After a short while, you will have lunch and then go for a siesta. After the siesta, you can have tea and resume your afternoon game drive within the park. You'll then drive back to the camp after your afternoon game drive. Enjoy a fresh shower and then dinner will be served.",
      },
      {
        day: 'Day 7',
        title: 'Moremi Game Reserve → Khwai Concession',
        text: "Wake up early in the morning, have a quick shower and have breakfast then while the staff is breaking down the camp. Immediately after breakfast, you'll venture through Moremi Game Reserve to Khwai, one of the best concessions in Botswana in terms of wildlife. Upon arrival, the camp will be set and staff will direct you to your camping tents. After a short while, you will have lunch and then go for a siesta. After the siesta, you can have tea and resume your afternoon game drive within the park. You'll then return to the campsite where dinner is served.",
      },
      {
        day: 'Day 8–9',
        title: 'Khwai Concession',
        text: "You'll wake up early in the morning, have a quick shower and breakfast then resume your game drive within the park to explore other parts of Khwai. Afterwards, come back to the camp. After a short while, you will have lunch and then go for a siesta. After the siesta, you can have tea and resume your afternoon game drive in Khwai. Drive back to the camp after your afternoon Mokoro Excursion. Later on, enjoy a fresh shower and then dinner will be served.",
      },
      {
        day: 'Day 10',
        title: 'Khwai Concession → Maun (departure)',
        text: "This is the last day of the trip. Wake up at around 8:00 am when breakfast will be served well in time. The staff will then break up the campsite and you will leave Khwai Concession at around 10:00 am for Maun where the safari will end.",
      },
    ],
  },
  {
    slug: 'okavango-delta-safari',
    name: 'Okavango Delta Safari',
    shortName: 'Okavango Delta Safari',
    category: 'Fly-In Lodge Safari',
    duration: '5 Days / 4 Nights',
    price: 'From $3077',
    priceNote: 'Indicative price — final cost depends on season and customisation. This is an example itinerary and can be customised on request.',
    heroImage: '/assets/images/packages/delta-chalet.jpg',
    gallery: [
      '/assets/images/packages/delta-chalet.jpg',
      '/assets/images/packages/luxury-bush-plane-flight.jpg',
      'https://images.pexels.com/photos/35722304/pexels-photo-35722304.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800',
      'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80',
    ],
    accommodation: '2 nights at Oddballs\' Enclave (classic Meru tents) & 2 nights at Camp Savuti (5 Meru tents)',
    meals: 'All meals included as per lodge package.',
    highlights: [
      'Private guided activities at Oddballs\' Enclave',
      'Guided walking on Chief\'s Island',
      'Mokoro through the Okavango Delta',
      'Exploring the magnificent Savuti Marsh',
    ],
    overview:
      'A fly-in lodge safari combining two intimate camps — Oddballs\' Enclave deep in the Delta and Camp Savuti in Chobe — for five days of guided walking, mokoro trails, and world-class game viewing.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Maun → Oddballs\' Enclave (2 nights)',
        text: "Upon arrival in Maun, you will be met by Delta Air who will assist you to the light aircraft and onward air transfer to Oddballs' Enclave. The Enclave is on a small island just off the south-western edge of Chief's Island, deep in the heart of the Okavango, and bordering Moremi Game Reserve. The camp is accessible only by light aircraft. On arrival, you will be met at the airstrip and welcomed to the island by your private guide, who will remain your guide for the duration of your stay. Oddballs' Enclave accommodates a maximum of 10 guests, in five twins or double bedded mini Meru tents, making it a classic and intimate camp. The tents are on elevated wooden decks, each with a semi-detached private bathroom with hot and cold running water and an alfresco bucket shower. The guest areas have a variety of comfortable seating and a raised viewing deck overlooks the sweep of the Delta – the perfect place to watch the sun or moon rise and view whatever wildlife may be visiting. Meals are enjoyed on the deck with spectacular views across the floodplains to distant island forests. The Enclave offers only walking and mokoro, the traditional dug-out canoe of the swamps. Your private guide (maximum of two guests per guide) was born and raised in the area. He owns his mokoro (the genuine wooden article, no plastic replicas for us) and will take you out on it in the early mornings and afternoons, to nearby islands where he will walk with you to view wildlife and the spectacular landscape that is the Okavango. On request, the camp will pack a picnic lunch for you, allowing you to stay out the whole day. Walking unarmed among the full range of Africa's wildlife is an experience that will live with you for a long time. Your guide is intimate with this landscape, and his knowledge of the big and little things that comprise it will astound you. Spend two nights at Oddballs' Enclave.",
      },
      {
        day: 'Day 3–4',
        title: 'Oddballs\' Enclave → Camp Savuti (2 nights)',
        text: "After breakfast at Oddballs' Enclave, you will depart by light aircraft to Camp Savuti. Camp Savuti is a 20-minute game drive from the Savuti airstrip in Chobe National Park. The Savuti Marsh, fed by the Savuti Channel, has developed a reputation over the years as one of the world's premier predator viewing areas, boasting one of the highest concentrations of wildlife on the African continent. A number of award-winning documentary films shot in Savuti have cemented its reputation. The Channel, dry since 1982, started flowing again in 2010 and is now once again flooding the Marsh, an area of sweet grasses that attract herbivores of every description and, this being Africa, their attendant predators. Camp Savuti is a small, intimate camp of 5 Meru tents accommodating a maximum of 10 guests in comfort and style. The tents have been positioned to ensure privacy and a modest level of exclusivity throughout the camp. Each tent sits on a platform, with views over the Savuti Channel. The tents are large and spacious with en-suite facilities. In the guest areas, there is a comfortable and open lounge, bar and dining area, and fire pit, all overlooking the Savuti Channel. The activities include morning and afternoon game drives through the park and along the fringes of the channel and marsh. The game-viewing vehicles are open to facilitate game-watching and photography, and your guide will delight in showing you the beauty and diversity of Savuti's natural wonders. This camp offers superb game and birding-viewing and the open area around the marsh is truly spectacular. Spend two nights at Camp Savuti.",
      },
      {
        day: 'Day 5',
        title: 'Camp Savuti → Maun (departure)',
        text: "Enjoy an early morning safari, after which breakfast is served. Depart Camp Savuti via light aircraft to Maun for your onward journey.",
      },
    ],
  },
  {
    slug: 'luxury-belmond-delta-victoria-falls',
    name: 'Luxury Belmond, Delta and Victoria Falls',
    shortName: 'Luxury Belmond',
    category: 'Luxury Fly-In Safari',
    duration: '7 Days / 6 Nights',
    price: 'From $4565',
    priceNote: 'Prices subject to change seasonally. Contact us for a tailored quote.',
    heroImage: '/assets/images/packages/luxury-bush-plane-airstrip.jpg',
    gallery: [
      '/assets/images/packages/luxury-bush-plane-airstrip.jpg',
      '/assets/images/packages/luxury-bush-plane-flight.jpg',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1200&q=80',
    ],
    accommodation: 'Belmond Eagle Island Camp (2 nights), Belmond Khwai River Lodge (2 nights), The Victoria Falls Hotel (2 nights)',
    meals: 'All meals included as per lodge package.',
    highlights: [
      'Scenic helicopter flight over the Delta',
      'Water-based safari by mokoro and motorized cruises',
      'Night-vision game drives at Khwai River Lodge',
      'Private guided walking tour of Victoria Falls',
      'Sundowner cruise on the Zambezi River',
    ],
    overview:
      'A seven-day luxury fly-in safari pairing Belmond\'s finest Delta lodges with the iconic Victoria Falls Hotel — the ultimate Botswana and Zimbabwe experience.',
    itinerary: [
      {
        day: 'Day 1–2',
        title: 'Maun → Belmond Eagle Island Camp (2 nights)',
        text: "Scheduled flight to Maun, where you will board a light aircraft and head to Belmond Eagle Island Camp for your 2 night stay. Offering an unrivaled water-based safari, Belmond Eagle Island Lodge has just reopened in November 2015 with a totally new look and feel, following a ten-month closure and almost total rebuild. The fresh new tented guest accommodation, restaurants and lounges reflect the region's natural beauty and the adventures of early explorers. Located in one of the delta's most pristine natural locations with a myriad of waterways, palm-treed islands, and vast flood plains. The camp offers a choice of game viewing by mokoro (traditional dugout canoe) or motorized sundowner cruises in the surrounding lagoons, walks and helicopter safaris. SCENIC HELICOPTER FLIGHT OVER THE DELTA: A scenic helicopter flight over Botswana is one of life's big adventures. Surprisingly, you may hover just a few feet over great herds of zebra as they continue to graze, completely unconcerned. Belmond Eagle Island Lodge is the only camp in the Okavango Delta that boasts a permanently based helicopter, allowing every one of our guests the opportunity to experience this once in a lifetime adventure.",
      },
      {
        day: 'Day 3–4',
        title: 'Moremi Wildlife Reserve → Belmond Khwai River Lodge (2 nights)',
        text: "Overlooking the vast Khwai River floodplains and beyond, Belmond Khwai River Lodge offers morning, afternoon and after-dark night-vision game drives in open Land Cruisers. Spend 2 nights enjoying this spectacular lodge. A cultural visit to the local village can be arranged, as well as guided safari walks along the Khwai River. If you wish to enjoy a little pampering, arrange an indulgent massage and body wrap in the spa or in the privacy of your own tent.",
      },
      {
        day: 'Day 5–6',
        title: 'Victoria Falls, Zimbabwe → The Victoria Falls Hotel (2 nights)',
        text: "Transfer by light aircraft to Vic Falls and by road to the historic Victoria Falls Hotel for a 2 night stay. In the afternoon you'll enjoy a private guided walking tour of Victoria Falls followed by a magnificent sundowner cruise on the mighty Zambezi River.",
      },
      {
        day: 'Day 7',
        title: 'Departure or optional extension',
        text: "There are many activities that can be enjoyed at the Falls so we can extend your stay else on the last day, transfer to the airport for your onward flight. NB: Prices subjected to change seasonally.",
      },
    ],
  },
  {
    slug: '7-day-delta-chobe',
    name: '7 Day Delta & Chobe',
    shortName: '7 Day Delta & Chobe',
    category: 'Overland Group Safari',
    duration: '7 Days',
    price: 'From $4565',
    priceNote: 'Contact us for a seasonal quote. Cross-border route: starts in Windhoek, Namibia, ends in Victoria Falls, Zimbabwe.',
    heroImage: 'https://images.pexels.com/photos/35994684/pexels-photo-35994684.jpeg?auto=compress&cs=tinysrgb&h=900&w=1920',
    gallery: [
      'https://images.pexels.com/photos/35994684/pexels-photo-35994684.jpeg?auto=compress&cs=tinysrgb&h=900&w=1920',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
      'https://images.pexels.com/photos/32957448/pexels-photo-32957448.jpeg?auto=compress&cs=tinysrgb&h=500&w=700',
      'https://images.pexels.com/photos/6995536/pexels-photo-6995536.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920',
    ],
    accommodation: 'Lodge accommodation in twin rooms with en-suite bathrooms',
    meals: 'Most meals included (Breakfast, Lunch & Dinner on most days)',
    note: 'This is a cross-border overland route starting in Windhoek, Namibia, and ending in Victoria Falls, Zimbabwe.',
    overview:
      'A seven-day overland adventure from Windhoek through the Kalahari, Okavango Delta, Makgadikgadi Salt Pans, and Chobe National Park to Victoria Falls — three countries, one epic journey.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Windhoek → Kalahari Desert → Ghanzi',
        text: "Our wilderness adventure departs from Windhoek the capital of Namibia. Leaving Windhoek we drive east into the Kalahari Desert, towards the Botswana border. The Kalahari is a semi-desert region, covering 930 000 km² of sandy plains on the interior plateau of Southern Africa. Driving into the barren and dry expanse of red-sand savannahs and low hills, we cross from Namibia into Botswana. We spend the night in Ghanzi, the capital of the Kalahari in remote western Botswana. Tonight we enjoy a lively San (bushmen) performance, showcasing traditional song, dance and storytelling practices of this ancient, semi-nomadic tribe.",
        highlights: 'San tribal evening',
        meals: 'Lunch & Dinner',
      },
      {
        day: 'Day 2',
        title: 'Ghanzi → Maun',
        text: "On the second morning, we join the local San for a guided walk in the Kalahari Desert. The nature walk reveals more about this harsh environment, it's fascinating animals and unusual plants. Walking with the San also gives you the chance to learn about these ancient hunter-gatherers and their culture. Discover the ingenious survival techniques and wealth of indigenous knowledge developed by the San over the ages. After our walk with the Kalahari San, we drive to Maun, the access hub for trips into the Okavango Delta. The delta is Botswana's crowning wilderness treasure - one of the wildest places in Africa. This afternoon you have the option of embarking on an optional flight over the Okavango Delta in a small fixed-wing plane. The scenic flight over the Okavango Delta offers sweeping views of the labyrinth of waterways, floodplains, islands and lagoons where wildlife can be spotted. The ever-changing delta system shrinks and swells with the rains, covering about 16 000 km² of unspoilt wetlands and plains, depending on the rains of the season. This is one of the largest inland deltas on the planet, with a multitude of waterways emptying into the semi-arid Kalahari basin. Regardless of the changing seasons and water levels, the delta remains a truly wild and tranquil natural wonder year-round. Tonight your guide tells you more about our day trip into the delta the next day. Alternatively, you can upgrade to a two-night Okavango Delta Trip (optional extra) and fly from Maun to a remote tented camp in the heart of the Okavango Delta this afternoon. In Maun accommodation is in twin rooms with en-suite bathrooms at a lodge on leafy grounds beside the Thalamakane River.",
        highlights: 'San guided nature walk',
        meals: 'Breakfast, Lunch & Dinner',
      },
      {
        day: 'Day 3',
        title: 'Okavango Delta day trip by mokoro',
        text: "Spend a full day exploring the UNESCO World Heritage Site of the Okavango Delta. Today is about being in untamed nature, taking a break from civilisation and experiencing the peace of the wild delta environment. In the morning we drive for about an hour to reach a mokoro polers' station where we meet the local guides who take us into the delta today. From there we continue by mekoros - the traditional dug-out canoes used to navigate the waterways and lagoons of the Okavango Delta. Each mokoro is moved through the water by an experienced local who stands in the back of the vessel and uses a long pole to steer two seated guests slowly along. Gliding along the reed-lined channels and undisturbed lagoons is the ideal way to take in the flora and fauna of the tranquil delta. Pausing at one of the small islands your local guides lead you on a bushwalk giving you a closer look at the unique plants and animals of this incredible ecosystem. The Okavango Delta hosts an astounding diversity of plant and animal species, including rare and endemic lifeforms, hence the delta's status as a World Heritage Site. Although our day trip into the delta is not primarily about spotting big game, we may come across numerous small creatures - insects, reptiles, birds and mammals, and perhaps even large animals. Large mammals include lions, leopards, buffalos, elephants, hippopotami, giraffes and more; all of which may be encountered on our explorations. Other mammalian inhabitants include numerous antelopes, such as the rare lechwe, tsesebe and sitatunga, as well as otters, civets, servals, genets and honey-badgers. The Okavango Delta is also home to crocodiles, geckos, tortoises, chameleons and a variety of other reptiles, along with an incredible diversity of plants and insects. The delta is a birding paradise with more than 450 bird species recorded here, amongst them several rare and endangered species. After the nature walk, your guides pole you back through the maze of delta waterways to the mooring point where the safari vehicle awaits. At the end of the day, you are driven back to the comfortable lodge in Maun.",
        highlights: 'Okavango Delta Day Trip by mokoro',
        meals: 'Breakfast, Lunch & Dinner',
      },
      {
        day: 'Day 4',
        title: 'Maun → Nata (Makgadikgadi Salt Pans)',
        text: "Today those who opted for the Upgraded Delta Trip will wake up in the heart of the wild Okavango Delta and enjoy breakfast at camp, before returning to the airstrip and flying out of the Okavango Delta. Once the group is reunited we board our overland adventure vehicle and depart from Maun. Leaving the watery delta region we travel east to the stark Makgadigadi Pans. Along the way we pass through sparsely populated and undeveloped rural Botswana, catching sight of the bleached expanse of the pans en route. Watch for the giant old baobab trees that line the road near Nata. Part of our drive takes us through Nxai Pan and Makgadigadi Pans, where we may spot antelopes and other wildlife, catching a few glimpses of the vast salt pans stretching out dramatically under wide skies. This afternoon we take an optional game drive in Nata Sanctuary to experience the vast spaciousness and silence out on this flat expanse. The Nata Pans are part of the extensive network of Makgadikgadi Salt Pans, once covered by massive inland lakes. This salt pan complex is one of the largest in the world and in winter the pans are dry and stark, whilst in summer short grasses and shallow pools attract an array of animals and birds. Nata is a breeding ground for waterbirds including pelicans and flamingoes so we may see flocks of these in season.",
        meals: 'Breakfast, Lunch & Dinner',
      },
      {
        day: 'Day 5',
        title: 'Nata → Kasane / Chobe National Park',
        text: "On day five we get up bright and early for our journey north to Kasane. Located in the far northeastern corner of Botswana, Kasane is the gateway to Chobe National Park. We head to our lodge beside the Chobe River, which forms the northern boundary of the national park. Later, we embark on an optional afternoon game drive in Chobe Park, venturing into the bush in open 4x4 safari vehicles. The most famous game park in Botswana, Chobe offers superb game viewing, boasting one of the highest concentrations of wild animals in Africa. The park is most famous for its big herds of elephants. Chances of encountering elephants are extremely high, as well we buffalo herds and various antelope species. Regular predator sightings include lion, hyena, jackal and even leopard. Driving in the open safari vehicle is a thrilling way to experience the African bush up close - sights, sounds, smells and all. We end our day off with a laid-back boat cruise on Chobe River. In the late afternoons, elephants tend to gather along the river, along with other animals, making this an ideal time for our sunset cruise. Keep your cameras ready as the river attracts an impressive array of birds. Crocodiles, hippos, baboons, lizards and antelopes are commonly spotted too.",
        highlights: 'Chobe National Park sunset boat cruise',
        meals: 'Breakfast, Lunch & Dinner',
      },
      {
        day: 'Day 6',
        title: 'Chobe → Victoria Falls, Zimbabwe',
        text: "Day six, time to cross into the final country on our Southern Africa overland adventure - Zimbabwe. The distance from Kasane to Victoria Fall is relatively short and soon we arrive at our next lodge along the Zambezi River. Today you have the chance to visit the natural wonder of the Victoria Falls waterfall. This is the largest waterfall on earth, plummeting 108 metres into the Batoka Gorge, in a surging curtain of water about 1708 metres (5604 feet) wide. The locals call it Mosi-oa-Tunya, which means the 'Smoke that Thunders' - an apt name for the roaring falls with its cloud of mist. After visiting the wonderous Vic Falls you can do some sightseeing in the historic town of Victoria Falls or head off on an optional adventure activity. Your guide can help you to choose and book activities for this afternoon and tomorrow, after the tour. Victoria Falls is known as the Adventure Capital of Southern Africa for good reason with an exciting mix of activities to experience. The 111 meters (364 feet) high bungee jump off the historical Victoria Falls Bridge, which connects the Zimbabwean and Zambian banks of the Zambezi River, is a top favourite with adrenalin seekers. Some of the biggest rapids in the world are found on this part of the Zambezi River, making the Victoria Falls area one of the best for whitewater rafting - a must for adventure lovers! Scenic flights over Vic Falls offer a thrilling way to witness the powerful falls, with choices including microlight, helicopter and small plane flights. Alternatively, you can browse local arts and crafts at the markets and sit at a coffee shop, before we meet up for dinner out (own account) in town tonight. Tonight we head to a local restaurant to celebrate the memories made on our magical adventure from Windhoek to Victoria Falls.",
        meals: 'Breakfast, Lunch & Dinner',
      },
      {
        day: 'Day 7',
        title: 'Victoria Falls — tour ends after breakfast',
        text: "Although our Delta & Chobe Adventure Safari comes to an end after breakfast at the lodge this morning, we highly recommend spending some extra time at the adventure hub of Victoria Falls. Optional Activities: Zambezi Sunset Boat Cruise, Bungee Jumping, Helicopter Flights, White Water Rafting.",
        meals: 'Breakfast',
      },
    ],
  },
  {
    slug: '8-day-botswana-romantic-safari',
    name: '8 Day Okavango, Moremi & Chobe Romantic Safari',
    shortName: '8 Day Romantic Safari',
    category: 'Couples Fly-In Safari',
    duration: '8 Days / 7 Nights',
    price: 'From $9,102',
    priceNote: 'For 2 adults. All package prices depend on season.',
    heroImage: 'https://images.pexels.com/photos/35722304/pexels-photo-35722304.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800',
    gallery: [
      'https://images.pexels.com/photos/35722304/pexels-photo-35722304.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800',
      '/assets/images/packages/delta-chalet.jpg',
      '/assets/images/packages/luxury-bush-plane-flight.jpg',
      '/assets/images/big5/elephant.jpg',
    ],
    accommodation: 'Luxury Delta camps & Savute Elephant Lodge (2 adults)',
    meals: 'Daily breakfast, lunches, romantic dinners & sundowners as per lodge itinerary.',
    highlights: [
      'Scenic light aircraft flight into the Okavango Delta',
      'Traditional mokoro excursion through the Delta channels',
      'Full-day guided game drives in Moremi Game Reserve',
      'Chobe River afternoon wildlife boat cruise',
      'Private sundowners and special romantic dinner for two',
    ],
    note: 'Designed for 2 adults. Suggested route: Maun → Okavango Delta → Moremi Game Reserve → Chobe National Park → Kasane.',
    overview:
      'An eight-day luxury romantic safari for two adults from Maun through the Okavango Delta, Moremi Game Reserve, and Chobe National Park to Kasane — pairing scenic bush flights and mokoro trails with private sundowners and intimate wildlife encounters.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Maun & transfer to the Okavango Delta',
        text: "• Arrive at Maun International Airport.\n• Meet and greet by your Safari Knight Tours representative.\n• Board a scenic light aircraft flight into the Okavango Delta.\n• Transfer to your Savute Elephant Lodge.\n• Enjoy lunch and time to relax.\n• Afternoon sunset experience overlooking the Delta.\n• Romantic dinner at the lodge.",
      },
      {
        day: 'Day 2',
        title: 'Discover the Okavango Delta',
        text: "• Early morning breakfast.\n• Traditional mokoro excursion through the Delta channels, subject to water conditions.\n• Discover the beautiful waterways and birdlife.\n• Return to camp for lunch and relaxation.\n• Afternoon wildlife experience by boat or safari vehicle, depending on the camp.\n• Enjoy a private sundowner and romantic dinner.",
      },
      {
        day: 'Day 3',
        title: 'Okavango Delta → Moremi Game Reserve',
        text: "• Breakfast at the lodge.\n• Scenic flight or arranged transfer to the Moremi region.\n• Check in and enjoy lunch.\n• Afternoon guided game drive.\n• Look out for elephants, giraffes, zebras, lions and other wildlife.\n• Return to camp for dinner under the African sky.",
      },
      {
        day: 'Day 4',
        title: 'Full-day safari in Moremi',
        text: "• Early morning tea or coffee.\n• Morning game drive with an experienced safari guide.\n• Explore the lagoons, floodplains and woodland habitats.\n• Return for brunch and relaxation.\n• Afternoon game drive.\n• Enjoy a sundowner in the African wilderness.\n• Dinner and overnight at the lodge.",
      },
      {
        day: 'Day 5',
        title: 'Moremi → Chobe National Park',
        text: "• Breakfast at the lodge.\n• Transfer towards the Chobe region, with connections arranged according to the selected camps.\n• Arrive at your accommodation and enjoy lunch.\n• Afternoon at leisure.\n• Optional wildlife viewing or a relaxing lodge experience.\n• Dinner and overnight.",
      },
      {
        day: 'Day 6',
        title: 'Explore Chobe National Park',
        text: "• Early morning game drive in Chobe National Park.\n• Search for elephants, buffalo, giraffes, antelope and predators.\n• Return to the lodge for breakfast.\n• Leisure time and lunch.\n• Afternoon boat cruise along the Chobe River.\n• Enjoy spectacular views of elephants and other wildlife gathering along the riverbanks.\n• Sunset drinks followed by dinner.",
      },
      {
        day: 'Day 7',
        title: 'Chobe relaxation & romantic experience',
        text: "• Leisurely breakfast overlooking the African wilderness.\n• Optional morning game drive.\n• Enjoy a relaxed afternoon at the lodge.\n• Optional spa treatment or private wildlife excursion.\n• Special romantic dinner arranged for two.\n• Celebrate the final evening of your Botswana safari.",
      },
      {
        day: 'Day 8',
        title: 'Departure from Botswana',
        text: "• Breakfast at the lodge.\n• Check out and transfer to Kasane International Airport.\n• Assistance with departure arrangements. End of your unforgettable Botswana safari.",
      },
    ],
  },
  {
    slug: '5-day-moremi-khwai-private-safari',
    name: '5 Day Moremi & Khwai Private 4x4 Safari',
    shortName: '5 Day Moremi & Khwai',
    category: 'Private 4x4 Lodge Safari',
    duration: '5 Days / 4 Nights',
    price: 'From $5,800',
    priceNote: 'For 4 adults. All package prices depend on season.',
    heroImage: '/assets/images/safari-camp-history.jpg',
    gallery: [
      '/assets/images/safari-camp-history.jpg',
      '/assets/images/big5/lion.jpg',
      '/assets/images/plan-your-trip.jpg',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80',
    ],
    accommodation: 'Moremi Game Reserve lodge/tented camp (2 nights) & Khwai lodge (2 nights)',
    meals: 'All breakfasts, lunches, sundowners & dinners at camp/lodge as outlined.',
    highlights: [
      'Private 4x4 safari vehicle transfers from Maun',
      'Two full nights in Moremi Game Reserve with guided game drives',
      'Two nights in the wildlife-rich Khwai Community Concession',
      'Traditional mokoro excursion and sunset sundowner',
      'Optional night game drive where permitted by the concession',
    ],
    note: 'Designed for 4 adults starting and ending in Maun (Destination: Maun, Moremi Game Reserve and Khwai).',
    overview:
      'A five-day private 4x4 safari for four adults exploring Maun, Moremi Game Reserve, and the Khwai Community Concession — combining Big Five game drives, mokoro excursions, Khwai River tracking, and optional night drives.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Maun & transfer to Moremi',
        text: "• Meet and greet at Maun International Airport.\n• Depart for Moremi Game Reserve in a private 4x4 safari vehicle.\n• Enjoy a scenic journey with wildlife viewing along the way.\n• Arrive at the lodge or tented camp.\n• Lunch and check-in.\n• Afternoon guided game drive.\n• Dinner under the African sky.\n• Overnight: Moremi Game Reserve.",
      },
      {
        day: 'Day 2',
        title: 'Full-day Moremi safari',
        text: "• Early morning tea or coffee.\n• Morning game drive to explore Moremi's wildlife.\n• Search for elephants, lions, leopards, buffalo and giraffes.\n• Return to camp for breakfast or brunch.\n• Afternoon leisure time.\n• Afternoon game drive.\n• Dinner and overnight at the lodge.\n• Overnight: Moremi Game Reserve – Night 2.",
      },
      {
        day: 'Day 3',
        title: 'Moremi → Khwai Community Concession',
        text: "• Breakfast at the camp.\n• Check out and transfer towards Khwai.\n• Wildlife viewing along the way.\n• Arrive at the selected lodge.\n• Lunch and relaxation.\n• Afternoon mokoro excursion, subject to water levels.\n• Enjoy a traditional sundowner experience.\n• Dinner at the lodge.\n• Overnight: Khwai.",
      },
      {
        day: 'Day 4',
        title: 'Khwai wilderness experience',
        text: "• Early morning guided game drive.\n• Explore the Khwai River area.\n• Return for breakfast.\n• Relax at the lodge or enjoy optional activities.\n• Afternoon game drive.\n• Optional night drive where permitted by the concession.\n• Dinner and overnight.\n• Overnight: Khwai – Night 2.",
      },
      {
        day: 'Day 5',
        title: 'Khwai → Maun & departure',
        text: "• Early morning breakfast.\n• Optional short morning game drive, depending on departure schedule.\n• Check out and transfer to Maun.\n• Arrive at Maun International Airport for onward departure. End of safari.",
      },
    ],
  },
  {
    slug: '10-day-botswana-4x4-self-drive',
    name: '10 Day Botswana 4x4 Self-Drive Adventure',
    shortName: '10 Day 4x4 Self-Drive',
    category: '4x4 Self-Drive Safari',
    duration: '10 Days / 9 Nights',
    price: 'From $11,050',
    priceNote: 'Suggested group of 2–4 travellers. All package prices depend on season.',
    heroImage: '/assets/images/plan-your-trip.jpg',
    gallery: [
      '/assets/images/plan-your-trip.jpg',
      '/assets/images/big5/buffalo.jpg',
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80',
      '/assets/images/packages/mobile-camping-safari.jpg',
    ],
    accommodation: 'Pre-booked wilderness campsites and lodges across Maun, Moremi, Khwai, Savuti, Chobe & Kasane',
    meals: 'Self-catering provisions plus camp and lodge dining along the route.',
    highlights: [
      'Fully equipped 4x4 safari vehicle with thorough Maun handover briefing',
      'Pre-booked campsites and lodges across Moremi, Khwai, Savuti & Chobe',
      'Navigate iconic 4x4 tracks through Savuti Marsh & Chobe Riverfront',
      'Optional mokoro excursion in Khwai & Chobe River boat cruise in Kasane',
    ],
    note: 'Suggested group: 2–4 travellers. Route: Maun → Makgadikgadi Pans → Moremi Game Reserve → Khwai → Savuti → Chobe Riverfront → Kasane.',
    overview:
      'A ten-day self-drive adventure in a fully equipped 4x4 safari vehicle from Maun to Kasane — offering wildlife viewing, cultural experiences, scenic landscapes, and authentic African wilderness across Moremi, Khwai, Savuti, and Chobe.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Maun',
        text: "• Arrive at Maun International Airport.\n• Collect your pre-booked, fully equipped 4x4 vehicle.\n• Meet your rental representative for a vehicle briefing.\n• Purchase groceries, drinking water, fuel and safari supplies.\n• Visit local shops for any last-minute requirements.\n• Relax at your lodge or campsite.\n• Overnight: Maun.",
      },
      {
        day: 'Day 2',
        title: 'Maun → Moremi Game Reserve',
        text: "• Early breakfast and departure.\n• Drive towards Moremi South Gate.\n• Complete park entry formalities.\n• Enjoy wildlife viewing along the way.\n• Look out for elephants, giraffes, zebras and antelope.\n• Arrive at your pre-booked campsite.\n• Set up camp and enjoy dinner around the fire.\n• Overnight: Moremi Game Reserve.",
      },
      {
        day: 'Day 3',
        title: 'Explore Moremi Game Reserve',
        text: "• Early morning self-drive game viewing.\n• Explore the reserve's woodland, floodplains and lagoons.\n• Return to camp for breakfast.\n• Relax during the warmer afternoon hours.\n• Afternoon wildlife drive.\n• Enjoy a traditional outdoor bush dinner.\n• Overnight: Moremi Game Reserve.",
      },
      {
        day: 'Day 4',
        title: 'Moremi → Khwai Community Concession',
        text: "• Breakfast and camp departure.\n• Drive towards Khwai through the northern Moremi area, subject to the condition of the route.\n• Cross into the Khwai Community Concession.\n• Check in at your campsite or lodge.\n• Enjoy an afternoon game drive.\n• Experience the beautiful Khwai River surroundings.\n• Overnight: Khwai.",
      },
      {
        day: 'Day 5',
        title: 'Full-day Khwai safari',
        text: "• Early morning wildlife drive.\n• Look for lions, leopards, elephants and wild dogs.\n• Return to camp for breakfast.\n• Optional mokoro excursion with a local guide, subject to water levels.\n• Enjoy another game drive and sunset photography.\n• Overnight: Khwai.",
      },
      {
        day: 'Day 6',
        title: 'Khwai → Savuti',
        text: "• Early breakfast and departure.\n• Travel towards Savuti through the designated 4x4 tracks.\n• Allow approximately 4–6 hours or longer, depending on sand and road conditions.\n• Arrive at campsite and check in.\n• Set up camp and relax.\n• Enjoy an evening around the campfire.\n• Overnight: Savuti, Chobe National Park.",
      },
      {
        day: 'Day 7',
        title: 'Discover Savuti',
        text: "• Early morning game drive.\n• Explore the Savuti Marsh and surrounding wildlife areas where accessible.\n• Search for lions, elephants, hyenas and other predators.\n• Return to camp for lunch.\n• Afternoon self-drive safari.\n• Enjoy a spectacular African sunset.\n• Overnight: Savuti.",
      },
      {
        day: 'Day 8',
        title: 'Savuti → Chobe Riverfront',
        text: "• Breakfast and check out.\n• Drive towards the Chobe Riverfront.\n• Enjoy wildlife viewing along the route.\n• Arrive at your campsite or lodge.\n• Afternoon game drive along the riverfront.\n• Photograph elephants, buffalo and hippos.\n• Enjoy sunset overlooking the Chobe River.\n• Overnight: Chobe Riverfront.",
      },
      {
        day: 'Day 9',
        title: 'Chobe National Park & Kasane',
        text: "• Early morning game drive along the Chobe River.\n• Return for breakfast.\n• Depart for Kasane.\n• Check in at your lodge.\n• Optional afternoon Chobe River boat cruise with a licensed operator.\n• Enjoy dinner and relax after your safari adventure.\n• Overnight: Kasane.",
      },
      {
        day: 'Day 10',
        title: 'Departure from Kasane',
        text: "• Breakfast at the lodge.\n• Check out.\n• Refuel and return the rental vehicle.\n• Transfer to Kasane International Airport, if required.\n• Depart Botswana. End of safari.",
      },
    ],
  },
  {
    slug: '6-day-family-lodges-wildlife-safari',
    name: '6 Day Family Lodges & Wildlife Safari',
    shortName: '6 Day Family Safari',
    category: 'Family 4x4 Lodge Safari',
    duration: '6 Days / 5 Nights',
    price: 'From $7,320',
    priceNote: 'All package prices depend on season.',
    heroImage: '/assets/images/big5/elephant.jpg',
    gallery: [
      '/assets/images/big5/elephant.jpg',
      '/assets/images/services/bird-watching-lilac-roller.jpg',
      'https://images.pexels.com/photos/16444281/pexels-photo-16444281.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80',
    ],
    accommodation: 'Family lodges & mid-range lodge in Maun, Nata & Kasane',
    meals: 'Daily lodge breakfasts, picnic lunch in Moremi, and dinners included as outlined.',
    highlights: [
      'Private 4x4 safari vehicle with dedicated driver-guide',
      'Full-day guided Moremi Game Reserve wildlife safari',
      'Nata Bird Sanctuary visit & Makgadikgadi landscape sunset',
      'Elephant Sands wildlife viewing stop en route to Kasane',
      'Chobe National Park morning game drive & afternoon boat cruise',
    ],
    note: 'Starting point: Maun. Ends with private road transfer to Kasane International Airport.',
    overview:
      'A six-day private 4x4 family safari from Maun to Kasane — pairing comfortable family lodges with Moremi Game Reserve game drives, Nata Bird Sanctuary, Makgadikgadi sunsets, Elephant Sands, and Chobe River boat cruises.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Maun',
        text: "• Airport pickup by your private driver-guide.\n• Transfer to your family lodge.\n• Check in and enjoy lunch.\n• Afternoon relaxation and swimming.\n• Dinner and overnight in Maun.",
      },
      {
        day: 'Day 2',
        title: 'Moremi Game Reserve',
        text: "• Breakfast at the lodge.\n• Travel by 4x4 safari vehicle to Moremi Game Reserve.\n• Guided wildlife viewing throughout the day.\n• Picnic lunch.\n• Look out for elephants, lions, giraffes and zebras.\n• Return to Maun in the afternoon.\n• Dinner and overnight.",
      },
      {
        day: 'Day 3',
        title: 'Maun → Nata',
        text: "• Breakfast and check out.\n• Private road transfer from Maun to Nata.\n• Stop at Gweta for refreshments.\n• Arrive at your mid-range lodge.\n• Visit Nata Bird Sanctuary, subject to conditions.\n• Enjoy the Makgadikgadi landscape and sunset.\n• Dinner and overnight in Nata.",
      },
      {
        day: 'Day 4',
        title: 'Nata → Kasane',
        text: "• Breakfast at the lodge.\n• Depart for Kasane in your private vehicle.\n• Stop at Elephant Sands for refreshments and wildlife viewing, if arranged.\n• Continue to Kasane.\n• Check in at your family lodge.\n• Afternoon relaxation.\n• Dinner and overnight.",
      },
      {
        day: 'Day 5',
        title: 'Chobe National Park',
        text: "• Breakfast at the lodge.\n• Guided morning game drive in Chobe National Park.\n• Return for lunch.\n• Afternoon Chobe River boat cruise.\n• Wildlife photography and family activities.\n• Dinner and overnight in Kasane.",
      },
      {
        day: 'Day 6',
        title: 'Departure',
        text: "• Breakfast.\n• Check out.\n• Private road transfer to Kasane International Airport.\n• Departure.",
      },
    ],
  },
  {
    slug: '10-day-machaba-gomoti-victoria-falls',
    name: '10 Day Machaba, Gomoti Plains & Victoria Falls Safari',
    shortName: '10 Day Vic Falls Safari',
    category: '4x4 Safari & Adventure',
    duration: '10 Days / 9 Nights',
    price: 'From $13,150',
    priceNote: 'All package prices depend on season.',
    heroImage: '/assets/images/big5/leopard.jpg',
    gallery: [
      '/assets/images/big5/leopard.jpg',
      '/assets/images/packages/delta-chalet.jpg',
      '/assets/images/safari-camp-history.jpg',
      'https://images.pexels.com/photos/35994684/pexels-photo-35994684.jpeg?auto=compress&cs=tinysrgb&h=900&w=1920',
    ],
    accommodation: 'Safari lodges & camps across Machaba, Gomoti Plains & Kasane',
    meals: 'Breakfasts, camp dinners & Lookout Café lunch included as outlined.',
    highlights: [
      'Game drives, walking safaris, mokoro rides, bird watching & bonfires at Machaba',
      'Day and night game drives, mokoro rides & boat rides at Gomoti Plains',
      'Morning and night game drives in Kasane plus Zambezi River safari',
      'Lunch at the Lookout Café and guided tour of Victoria Falls',
      'Thrilling zipline experience over Victoria Falls',
    ],
    note: 'Transportation by 4x4 safari vehicle from Maun through Machaba and Gomoti Plains to Kasane and Victoria Falls.',
    overview:
      'A ten-day 4x4 wildlife and adventure expedition from Maun through Machaba and Gomoti Plains to Kasane and Victoria Falls — featuring walking safaris, mokoro and boat rides, day and night game drives, Zambezi River safaris, and Victoria Falls ziplining.',
    itinerary: [
      {
        day: 'Day 1–4',
        title: 'Arrival in Maun → Machaba',
        text: "• Game drive.\n• Walking safari.\n• Mokoro rides.\n• Bird watching.\n• Bonfires.\n• Dinners.",
      },
      {
        day: 'Day 4–7',
        title: 'Gomoti Plains',
        text: "• Night and day game drives.\n• Mokoro rides.\n• Boat rides.\n• Breakfast.\n• Dinner.",
      },
      {
        day: 'Day 7–9',
        title: 'Kasane & Victoria Falls',
        text: "• Arrive in Kasane.\n• Lunch at the Lookout Café.\n• Morning and night game drives.\n• Zambezi River safari.\n• Guided tour of Victoria Falls.\n• Zipline in Victoria Falls.",
      },
      {
        day: 'Day 10',
        title: 'Kasane (departure)',
        text: "• Departure from Kasane.\n• End of tour.",
      },
    ],
  },
];

export function getPackage(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export const services = [
  {
    title: 'Accommodation bookings & reservations',
    description: 'We handle lodge and camp reservations across Botswana and neighbouring countries, from budget camping to luxury fly-in lodges.',
    icon: 'BedDouble',
  },
  {
    title: 'Group tours & tailor-made safaris',
    description: 'Join a scheduled group departure or let us craft a private, fully customised itinerary built around your interests and pace.',
    icon: 'Users',
  },
  {
    title: 'Bird watching & sceneries',
    description: 'Botswana hosts over 450 bird species. We\'ll guide you to the best floodplains, lagoons, and pans for unforgettable birding.',
    icon: 'Binoculars',
  },
  {
    title: 'Nature expeditions & cultural programmes',
    description: 'Go beyond game drives — meet San communities, explore the Makgadikgadi Salt Pans, and discover the people and landscapes of Botswana.',
    icon: 'Compass',
  },
];

export const pillars = [
  {
    title: 'History',
    text: 'Safari Knight Tours was born from a vision to showcase the extraordinary beauty, wildlife, culture, and natural wonders of Botswana to visitors from around the world. Inspired by the spirit of African adventure, the company aims to give travellers an opportunity to discover the true heart of Botswana through unforgettable safari experiences.',
  },
  {
    title: "Preserving Botswana's natural wonders",
    text: "Inspiration is driven by the owners and staff, who have a true love for the country and a deep-seated commitment, not only to preserve Botswana's wildlife and natural wonders, but to share them with the rest of the world.",
  },
  {
    title: 'Botswana and beyond',
    text: 'Strengthened by valuable experience gained to date in its home market, Safari Knight Tours intends to expand into numerous other African destinations, partnering with the best suppliers who share the same level of expertise, enthusiasm, and drive.',
  },
  {
    title: 'Our experience',
    text: "As an experienced tour operator, we personalise our safaris according to our customer's tastes and needs. Safari Knight Tours combines luxury, style, service, and authenticity to provide a unique, exciting adventure. All of our safaris are conducted by talented, responsible, and caring guides, in comfortable 4×4 safari vehicles.",
  },
  {
    title: 'Our pride',
    text: 'While we endeavour to offer competitive prices, we will always favour ethics, quality, and financial protection. We place the utmost importance on ensuring our guides are well paid and looked after, and our safari vehicle fleet is well maintained.',
  },
];
export const testimonials = [
  {
    name: 'Mark & Sarah Jenkins',
    location: 'London, United Kingdom',
    quote: 'Our 10-day mobile camping safari through Moremi and the Okavango Delta was completely transformative. Sleeping under the African stars and waking to lions roaring in the distance is something we will never forget. Safari Knight’s guides are true masters of the bush.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    sample: false,
  },
  {
    name: 'The Van der Bilt Family (Lars, Anouk & Kids)',
    location: 'Amsterdam, Netherlands',
    quote: 'Travelling with our 7 and 10 year old children through Botswana felt daunting until we spoke with Safari Knight. They curated the most engaging, family-friendly game drives, pointed out every bird and animal track to the kids, and arranged safe, comfortable camp lodges. Unforgettable for the whole family!',
    photo: '/assets/images/reviews/european-family.jpg',
    sample: false,
  },
  {
    name: 'Elena & Lukas Weber',
    location: 'Munich, Germany',
    quote: 'The luxury fly-in safari exceeded all expectations. Flying into the remote bush airstrip on a light aircraft and seeing herds of elephants from the air was magical. Every single detail, from the lodge hospitality to the private game drives, was flawless.',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    sample: false,
  },
  {
    name: 'Charlotte Dubois',
    location: 'Geneva, Switzerland',
    quote: 'As a solo female traveller, safety, genuine local expertise, and serene wilderness were my top priorities. Safari Knight took exquisite care of every detail from the bush flights to the mokoro trails. Waking up to delta bird calls was sheer bliss.',
    photo: '/assets/images/reviews/european-woman.jpg',
    sample: false,
  },
  {
    name: 'Dr. Henrik Lindqvist',
    location: 'Stockholm, Sweden',
    quote: 'The level of professionalism and ecological understanding of the Okavango habitats was exceptional. Having travelled on safaris across East Africa, Botswana with Safari Knight was leagues ahead in raw wilderness authenticity and uncrowded sightings.',
    photo: '/assets/images/reviews/european-man.jpg',
    sample: false,
  },
  {
    name: 'David & Emily Miller',
    location: 'Colorado, United States',
    quote: 'From gliding through quiet papyrus channels on a mokoro to unforgettable predator sightings in Savuti Marsh, Safari Knight delivered a genuine once-in-a-lifetime adventure. The 4x4 vehicles were exceptionally comfortable and well equipped.',
    photo: '/assets/images/reviews/dave-emily.jpg',
    sample: false,
  },
  {
    name: 'Kenji & Mei Takahashi',
    location: 'Tokyo, Japan',
    quote: 'As passionate wildlife photographers, we wanted quiet, unhurried encounters. Our guide understood lighting, animal behavior, and positioning better than anyone we have ever toured with. We captured dream shots of leopards and wild dogs.',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    sample: false,
  },
  {
    name: 'Rajiv & Priya Sharma',
    location: 'Singapore',
    quote: 'Watching hundreds of elephants gather along the Chobe River at sunset was breathtaking. The attention to safety, wonderful food in camp, and deep knowledge shared by the guides made this trip unforgettable for our entire family.',
    photo: '/assets/images/reviews/rajiv-priya.jpg',
    sample: false,
  },
  {
    name: 'Kagiso & Tebogo Moloi',
    location: 'Gaborone, Botswana',
    quote: 'Even as Botswana locals who know our country well, Safari Knight gave us an intimate, respectful look into pristine pockets of the Delta we had never experienced. Proud to support an authentic homegrown safari company.',
    photo: '/assets/images/reviews/kagiso-tebogo.jpg',
    sample: false,
  },
];

export const planTripDestinations = [
  { id: 'unsure', label: 'Not sure — recommend a package for me', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80' },
  { id: '10-day-camping', label: '10 Day Camping In Okavango Delta', image: '/assets/images/packages/mobile-camping-safari.jpg' },
  { id: 'okavango-safari', label: 'Okavango Delta Safari', image: '/assets/images/packages/delta-chalet.jpg' },
  { id: 'luxury-belmond', label: 'Luxury Belmond, Delta & Victoria Falls', image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&w=1200&q=80' },
  { id: '7-day-delta-chobe', label: '7 Day Delta & Chobe', image: 'https://images.pexels.com/photos/35994684/pexels-photo-35994684.jpeg?auto=compress&cs=tinysrgb&h=900&w=1920' },
  { id: '8-day-romantic-safari', label: '8 Day Okavango, Moremi & Chobe Romantic Safari', image: 'https://images.pexels.com/photos/35722304/pexels-photo-35722304.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800' },
  { id: '5-day-moremi-khwai', label: '5 Day Moremi & Khwai Private 4x4 Safari', image: '/assets/images/safari-camp-history.jpg' },
  { id: '10-day-4x4-self-drive', label: '10 Day Botswana 4x4 Self-Drive Adventure', image: '/assets/images/plan-your-trip.jpg' },
  { id: '6-day-family-safari', label: '6 Day Family Lodges & Wildlife Safari', image: '/assets/images/big5/elephant.jpg' },
  { id: '10-day-machaba-gomoti', label: '10 Day Machaba, Gomoti Plains & Victoria Falls Safari', image: '/assets/images/big5/leopard.jpg' },
];

export const planTripGroupSizes = [
  { id: 'solo', label: 'Solo', image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80' },
  { id: 'couple', label: 'Couple', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80' },
  { id: 'small-group', label: 'Small Group (3–4)', image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1200&q=80' },
  { id: 'big-group', label: 'Big Group (5+)', image: 'https://images.pexels.com/photos/16444281/pexels-photo-16444281.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1800' },
];

export const planTripDurations = [
  { id: '1-3', label: '1 to 3 Days' },
  { id: '4-5', label: '4 to 5 Days' },
  { id: '6-7', label: '6 to 7 Days' },
  { id: '8+', label: '8+ Days' },
];

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'What We Offer', path: '/services' },
  { label: 'Our Packages', path: '/packages' },
  { label: 'Plan Your Trip', path: '/plan-your-trip' },
  { label: 'Contact Us', path: '/contact' },
];
