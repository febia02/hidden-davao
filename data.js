
/*
  HIDDEN DAVAO — CAFÉ DATA
  All café information is stored here.
  Update photos and verify business details before publishing.
*/

const cafes = [

  // ORIGINAL CAFÉS

  {
    id: "glasshouse-coffee",
    name: "Glasshouse Coffee",
    area: "Poblacion",
    address: "143 Rizal Street, Poblacion District, Davao City",
    description: "A small coffee stop set within the garden of the Oboza Heritage House. A lovely pick for a slower coffee break in the city.",
    vibe: "Garden hideaway",
    tags: ["garden", "specialty"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Sunlit café interior with tables and plants",
    mapsQuery: "Glasshouse Coffee Davao City"
  },

  {
    id: "knto-cinco",
    name: "Knto Cinco",
    area: "Poblacion",
    address: "Corner Porras Street and Lapu-Lapu Street, Davao City",
    description: "A specialty coffee destination with coffee, matcha, and other drink options. A good name to add to a city-center café crawl.",
    vibe: "Coffee & matcha",
    tags: ["specialty", "matcha"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Cozy café seating and counter",
    mapsQuery: "Knto Cinco Davao City"
  },

  {
    id: "poc",
    name: "P.O.C. — Pursuit of Coffee",
    area: "Matina",
    address: "Unit 1, Segue Building, Tulip Drive, Matina Crossing, Davao City",
    description: "A specialty coffee shop in the Matina area, known for its crafted coffee drinks and pour-over options.",
    vibe: "Specialty coffee",
    tags: ["specialty"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Freshly brewed coffee on a café table",
    mapsQuery: "Pursuit of Coffee POC Tulip Drive Davao"
  },

  {
    id: "hidn-coffee",
    name: "Hid'n Coffee",
    area: "Obrero",
    address: "Palm Village, Nicasio Torres Street, Obrero, Davao City",
    description: "An outdoor, garden-style coffee spot. A choice for visitors who enjoy a more open-air café setting.",
    vibe: "Outdoor escape",
    tags: ["garden"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Coffee cup on a wooden table in a green setting",
    mapsQuery: "Hid'n Coffee Nicasio Torres Davao"
  },

  {
    id: "kopi-wabi",
    name: "Kopi Wabi Home Cafe",
    area: "Matina",
    address: "Davao Executive Homes, Mercedes Benz Street, Matina, Davao City",
    description: "A neighborhood home café with a relaxed, come-as-you-are feel. Coffee and matcha both have a place on its menu.",
    vibe: "Neighborhood café",
    tags: ["matcha"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Warm neighborhood café interior",
    mapsQuery: "Kopi Wabi Home Cafe Matina Davao"
  },

  {
    id: "coffeecat",
    name: "Coffeecat",
    area: "Poblacion",
    address: "Primeland Building, Emilio Jacinto Extension, Davao City",
    description: "A downtown coffee and dessert stop with coffee, tea-based drinks, frozen yogurt, and light meals.",
    vibe: "Coffee & treats",
    tags: ["dessert"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Iced coffee and pastry on a café table",
    mapsQuery: "Coffeecat Davao City"
  },


  // YOUR FAVORITE CAFÉS 🍓

  {
    id: "habitat",
    name: "Habitat",
    area: "Poblacion",
    address: "740 Tionko Avenue, Poblacion District, Davao City",
    description: "A welcoming café for coffee, food, and catching up with friends. A lovely addition to your Davao café list.",
    vibe: "Social café hangout",
    tags: ["coffee", "specialty"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Warm and inviting modern coffee shop",
    mapsQuery: "Habitat Coffee Tionko Avenue Davao City"
  },

  {
    id: "whisk",
    name: "Whisk",
    area: "Matina",
    address: "Juna The Compound, Tulip Drive, Matina, Davao City",
    description: "A matcha-focused café for those who enjoy creamy matcha drinks and a cozy café atmosphere.",
    vibe: "Matcha haven",
    tags: ["matcha", "specialty"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Matcha latte served in a café",
    mapsQuery: "Whisk Davao Juna The Compound"
  },

  {
    id: "fiend",
    name: "Fiend",
    area: "Matina",
    address: "Juna Avenue, Matina, Davao City",
    description: "A coffee stop for specialty drink lovers, including those who enjoy exploring matcha and other café favorites.",
    vibe: "Coffee and matcha stop",
    tags: ["coffee", "matcha"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Freshly prepared coffee drink",
    mapsQuery: "Fiend Coffee Club Juna Avenue Davao City"
  },

  {
    id: "andmatcha",
    name: "&Matcha",
    area: "Matina",
    address: "Three Yards, Casiana, Matina, Davao City",
    description: "A matcha destination for anyone who appreciates the earthy flavor, creamy texture, and variety of matcha-based drinks.",
    vibe: "Matcha sanctuary",
    tags: ["matcha", "specialty"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Green matcha latte in a minimalist café",
    mapsQuery: "&Matcha Three Yards Davao City"
  },

  {
    id: "aloha-kakou",
    name: "Aloha Kakou",
    area: "Ecoland",
    address: "Casabella 2, Quimpo Boulevard, Ecoland, Davao City",
    description: "A neighborhood café with a tropical-inspired atmosphere, perfect for enjoying coffee, matcha, and good company.",
    vibe: "Tropical neighborhood café",
    tags: ["coffee", "matcha", "cozy"],
    priceNote: "Check the café's current menu",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Coffee and pastries on a cozy café table",
    mapsQuery: "Aloha Kakou Neighborhood Cafe Davao City"
  }

];
