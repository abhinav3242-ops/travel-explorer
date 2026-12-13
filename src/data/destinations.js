import baliImage from "../assets/images/bali.jpg";
import kyotoImage from "../assets/images/kyoto.jpg";
import parisImage from "../assets/images/paris.jpg";
import santoriniImage from "../assets/images/santorini.jpg";
import swissAlpsImage from "../assets/images/swiss-alps.jpg";
import cappadociaImage from "../assets/images/cappadocia.jpg";
import marrakechImage from "../assets/images/marrakech.jpg";
import lisbonImage from "../assets/images/lisbon.jpg";
import hanoiImage from "../assets/images/hanoi.jpg";
import reykjavikImage from "../assets/images/reykjavik.jpg";
import patagoniaImage from "../assets/images/patagonia.jpg";
import baliUbudImage from "../assets/images/bali-ubud.jpg";
import baliTanahLotImage from "../assets/images/bali-tanah-lot.jpg";
import kyotoFushimiInariImage from "../assets/images/kyoto-fushimi-inari.jpg";
import kyotoKinkakuJiImage from "../assets/images/kyoto-kinkaku-ji.jpg";
import parisEiffelTowerImage from "../assets/images/paris-eiffel-tower.jpg";
import parisLouvreImage from "../assets/images/paris-louvre.jpg";
import santoriniOiaImage from "../assets/images/santorini-oia.jpg";
import santoriniFiraImage from "../assets/images/santorini-fira.jpg";
import swissAlpsMatterhornImage from "../assets/images/swiss-alps-matterhorn.jpg";
import swissAlpsJungfraujochImage from "../assets/images/swiss-alps-jungfraujoch.jpg";
import cappadociaGoremeImage from "../assets/images/cappadocia-goreme.jpg";
import cappadociaUchisarImage from "../assets/images/cappadocia-uchisar.jpg";
import marrakechJemaaImage from "../assets/images/marrakech-jemaa-el-fnaa.jpg";
import marrakechKoutoubiaImage from "../assets/images/marrakech-koutoubia.jpg";
import lisbonBelemTowerImage from "../assets/images/lisbon-belem-tower.jpg";
import lisbonJeronimosImage from "../assets/images/lisbon-jeronimos.jpg";
import hanoiHoanKiemImage from "../assets/images/hanoi-hoan-kiem.jpg";
import hanoiTempleOfLiteratureImage from "../assets/images/hanoi-temple-of-literature.jpg";
import reykjavikHallgrimskirkjaImage from "../assets/images/reykjavik-hallgrimskirkja.jpg";
import reykjavikGullfossImage from "../assets/images/reykjavik-gullfoss.jpg";
import patagoniaElChaltenImage from "../assets/images/patagonia-el-chalten.jpg";
import patagoniaFitzRoyImage from "../assets/images/patagonia-fitz-roy.jpg";
import patagoniaPeritoMorenoImage from "../assets/images/patagonia-perito-moreno.jpg";

/**
 * Curated destination dataset.
 * `categories` references ids from src/data/categories.js;
 * `region` is searchable alongside name and country.
 * `featured` places appear in the homepage editorial grid.
 * Detail pages read `tagline`, `longDescription`, `bestTime`, `idealStay`,
 * `coords`, `attractions` and `gallery`.
 */
export const destinations = [
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    description:
      "Emerald rice terraces, temple mornings and a coastline made for slow sunsets.",
    tagline: "Temples at dawn, rice terraces at dusk.",
    longDescription: [
      "Bali is many islands in one: a surf coast in the south, a volcanic spine in the north and a cultural heart around Ubud where dance, carving and offerings shape daily life.",
      "Come for the beaches, stay for the mornings: markets before the heat, temple courtyards at first light and long dinners under string lights.",
    ],
    bestTime: "April to October, the dry season",
    idealStay: "5 to 7 days",
    coords: { lat: -8.4095, lng: 115.1889 },
    categories: ["beaches", "nature"],
    image: baliImage,
    width: 1600,
    height: 734,
    alt: "Bali, Indonesia",
    featured: true,
    attractions: [
      {
        name: "Tanah Lot",
        description:
          "A sea temple perched on a rock just off the coast, best visited at low tide and again at sunset.",
        image: baliTanahLotImage,
        alt: "Tanah Lot sea temple, Bali",
        width: 1600,
        height: 1067,
      },
      {
        name: "Ubud",
        description:
          "The island's cultural centre: rice terraces, artist studios, a monkey forest and the best food in Bali.",
        image: baliUbudImage,
        alt: "Ubud, Bali",
        width: 1600,
        height: 1067,
      },
    ],
    gallery: [
      {
        src: baliImage,
        alt: "Bali, Indonesia",
        caption: "Bali",
        width: 1600,
        height: 734,
      },
      {
        src: baliTanahLotImage,
        alt: "Tanah Lot sea temple, Bali",
        caption: "Tanah Lot",
        width: 1600,
        height: 1067,
      },
      {
        src: baliUbudImage,
        alt: "Ubud, Bali",
        caption: "Ubud",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "East Asia",
    description:
      "Quiet gardens, wooden lanes and a thousand years of craft in every corner.",
    tagline: "A thousand years of quiet craft.",
    longDescription: [
      "Kyoto was the imperial capital for over a millennium, and it still feels like it: wooden machiya townhouses, mossy gardens and shrines tucked at the end of ordinary streets.",
      "Walk early, eat simply and slowly: markets in the morning, temple gardens at midday, a riverside dinner as the lanterns come on.",
    ],
    bestTime: "March to May, or October to November",
    idealStay: "3 to 5 days",
    coords: { lat: 35.0116, lng: 135.7681 },
    categories: ["cities", "nature"],
    image: kyotoImage,
    width: 1600,
    height: 1057,
    alt: "Kyoto, Japan",
    featured: true,
    attractions: [
      {
        name: "Fushimi Inari-taisha",
        description:
          "Hillside shrine famous for thousands of vermilion torii gates winding up the mountain.",
        image: kyotoFushimiInariImage,
        alt: "Torii gates at Fushimi Inari-taisha, Kyoto",
        width: 1600,
        height: 1067,
      },
      {
        name: "Kinkaku-ji",
        description:
          "The Golden Pavilion, a Zen temple mirrored in a pond and framed by maples.",
        image: kyotoKinkakuJiImage,
        alt: "Kinkaku-ji Golden Pavilion, Kyoto",
        width: 1600,
        height: 2400,
      },
    ],
    gallery: [
      {
        src: kyotoImage,
        alt: "Kyoto, Japan",
        caption: "Kyoto",
        width: 1600,
        height: 1057,
      },
      {
        src: kyotoFushimiInariImage,
        alt: "Torii gates at Fushimi Inari-taisha, Kyoto",
        caption: "Fushimi Inari-taisha",
        width: 1600,
        height: 1067,
      },
      {
        src: kyotoKinkakuJiImage,
        alt: "Kinkaku-ji Golden Pavilion, Kyoto",
        caption: "Kinkaku-ji",
        width: 1600,
        height: 2400,
      },
    ],
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    region: "Western Europe",
    description:
      "Boulevard cafés, gallery afternoons and the river that ties it all together.",
    tagline: "Café hours and gallery afternoons.",
    longDescription: [
      "Paris is best measured in neighbourhoods, not monuments: a market here, a hidden courtyard there, the river tying it together.",
      "Do less than you think you should. One museum, one long lunch and one aimless walk per day is the right pace.",
    ],
    bestTime: "April to June, or September to October",
    idealStay: "4 to 6 days",
    coords: { lat: 48.8566, lng: 2.3522 },
    categories: ["cities"],
    image: parisImage,
    width: 1600,
    height: 1000,
    alt: "Paris, France",
    featured: true,
    attractions: [
      {
        name: "Eiffel Tower",
        description:
          "The city's iron landmark, best at dusk when it starts to sparkle.",
        image: parisEiffelTowerImage,
        alt: "The Eiffel Tower, Paris",
        width: 1600,
        height: 2665,
      },
      {
        name: "Louvre",
        description:
          "One of the world's great museums, housed in a former palace, home to the Mona Lisa and far more.",
        image: parisLouvreImage,
        alt: "The Louvre museum, Paris",
        width: 1600,
        height: 672,
      },
    ],
    gallery: [
      {
        src: parisImage,
        alt: "Paris, France",
        caption: "Paris",
        width: 1600,
        height: 1000,
      },
      {
        src: parisEiffelTowerImage,
        alt: "The Eiffel Tower, Paris",
        caption: "Eiffel Tower",
        width: 1600,
        height: 2665,
      },
      {
        src: parisLouvreImage,
        alt: "The Louvre museum, Paris",
        caption: "Louvre",
        width: 1600,
        height: 672,
      },
    ],
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Southern Europe",
    description:
      "Whitewashed villages stacked above a caldera the colour of deep blue ink.",
    tagline: "Whitewashed villages above a caldera.",
    longDescription: [
      "Santorini is a volcanic rim: villages stacked on the cliff edge above water the colour of ink, with vineyards on the inner plain.",
      "Go for the light and the swims, but keep mornings for the villages before the cruise crowds arrive.",
    ],
    bestTime: "May to June, or September to October",
    idealStay: "3 to 4 days",
    coords: { lat: 36.3932, lng: 25.4615 },
    categories: ["beaches", "cities"],
    image: santoriniImage,
    width: 1600,
    height: 1002,
    alt: "Santorini, Greece",
    featured: true,
    attractions: [
      {
        name: "Oia",
        description:
          "The famous sunset village: blue domes, windmills and the best-known viewpoint on the island.",
        image: santoriniOiaImage,
        alt: "Oia at sunset, Santorini",
        width: 1600,
        height: 1066,
      },
      {
        name: "Fira",
        description:
          "The island's capital, clinging to the caldera edge with museums, tavernas and the cable car.",
        image: santoriniFiraImage,
        alt: "Fira, Santorini",
        width: 1350,
        height: 600,
      },
    ],
    gallery: [
      {
        src: santoriniImage,
        alt: "Santorini, Greece",
        caption: "Santorini",
        width: 1600,
        height: 1002,
      },
      {
        src: santoriniOiaImage,
        alt: "Oia at sunset, Santorini",
        caption: "Oia",
        width: 1600,
        height: 1066,
      },
      {
        src: santoriniFiraImage,
        alt: "Fira, Santorini",
        caption: "Fira",
        width: 1350,
        height: 600,
      },
    ],
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Central Europe",
    description:
      "Glacier walks, alpine chalets and air you can feel in your lungs.",
    tagline: "Thin air and wide horizons.",
    longDescription: [
      "The Swiss Alps are a whole way of living above the clouds: mountain railways, dairy huts and trails that start at the doorstep of a village.",
      "Pack layers, ride the trains and let a peak decide your day.",
    ],
    bestTime: "June to September for hiking",
    idealStay: "4 to 6 days",
    coords: { lat: 46.0207, lng: 7.7491 },
    categories: ["mountains", "adventure", "nature"],
    image: swissAlpsImage,
    width: 1600,
    height: 1066,
    alt: "The Matterhorn, Swiss Alps",
    featured: true,
    attractions: [
      {
        name: "Matterhorn",
        description:
          "The unmistakable pyramid peak, best seen from Zermatt and the surrounding ridges.",
        image: swissAlpsMatterhornImage,
        alt: "The Matterhorn, Switzerland",
        width: 1610,
        height: 1073,
      },
      {
        name: "Jungfraujoch",
        description:
          "The “Top of Europe”: a railway station at 3,454 metres between glaciers.",
        image: swissAlpsJungfraujochImage,
        alt: "Jungfraujoch station, Swiss Alps",
        width: 1600,
        height: 1067,
      },
    ],
    gallery: [
      {
        src: swissAlpsImage,
        alt: "The Matterhorn, Swiss Alps",
        caption: "Swiss Alps",
        width: 1600,
        height: 1066,
      },
      {
        src: swissAlpsMatterhornImage,
        alt: "The Matterhorn, Switzerland",
        caption: "Matterhorn",
        width: 1610,
        height: 1073,
      },
      {
        src: swissAlpsJungfraujochImage,
        alt: "Jungfraujoch station, Swiss Alps",
        caption: "Jungfraujoch",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "cappadocia",
    name: "Cappadocia",
    country: "Türkiye",
    region: "Anatolia",
    description:
      "Fairy chimneys, cave dwellings and balloon-strewn skies at first light.",
    tagline: "Fairy chimneys and balloon-filled skies.",
    longDescription: [
      "Cappadocia is soft volcanic rock carved into dwellings, churches and underground cities over thousands of years.",
      "Sunrise is the show: balloons over the valleys, then long walks through the canyons in the afternoon.",
    ],
    bestTime: "April to June, or September to November",
    idealStay: "3 to 4 days",
    coords: { lat: 38.6431, lng: 34.8289 },
    categories: ["adventure", "nature"],
    image: cappadociaImage,
    width: 1600,
    height: 1067,
    alt: "Cappadocia, Türkiye",
    featured: true,
    attractions: [
      {
        name: "Göreme",
        description:
          "The heart of the region: rock-cut churches, an open-air museum and valley trails from the village.",
        image: cappadociaGoremeImage,
        alt: "Göreme town and valley, Cappadocia",
        width: 1600,
        height: 1067,
      },
      {
        name: "Uçhisar",
        description:
          "The tallest rock castle in the region, with views across the valleys to the horizon.",
        image: cappadociaUchisarImage,
        alt: "Uçhisar castle rock, Cappadocia",
        width: 1600,
        height: 1067,
      },
    ],
    gallery: [
      {
        src: cappadociaImage,
        alt: "Cappadocia, Türkiye",
        caption: "Cappadocia",
        width: 1600,
        height: 1067,
      },
      {
        src: cappadociaGoremeImage,
        alt: "Göreme town and valley, Cappadocia",
        caption: "Göreme",
        width: 1600,
        height: 1067,
      },
      {
        src: cappadociaUchisarImage,
        alt: "Uçhisar castle rock, Cappadocia",
        caption: "Uçhisar",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    region: "North Africa",
    description:
      "Souk alleys, courtyard riads and a square that turns into theatre after dark.",
    tagline: "Souks, riads and evening theatre.",
    longDescription: [
      "Marrakech runs on contrast: walled medina alleys and courtyard calm, orange juice at dusk and quiet tiles at noon.",
      "Stay in a riad, get a little lost and come back to a roof terrace for the evening call to prayer.",
    ],
    bestTime: "March to May, or October to November",
    idealStay: "3 to 4 days",
    coords: { lat: 31.6295, lng: -7.9811 },
    categories: ["cities", "adventure"],
    image: marrakechImage,
    width: 1600,
    height: 947,
    alt: "Marrakech, Morocco",
    featured: false,
    attractions: [
      {
        name: "Jemaa el-Fnaa",
        description:
          "The great square: storytellers, food stalls and musicians that fill it every evening.",
        image: marrakechJemaaImage,
        alt: "Jemaa el-Fnaa square, Marrakech",
        width: 1600,
        height: 1067,
      },
      {
        name: "Koutoubia",
        description:
          "The 12th-century mosque whose minaret towers over the medina and orange gardens.",
        image: marrakechKoutoubiaImage,
        alt: "Koutoubia mosque, Marrakech",
        width: 1600,
        height: 2133,
      },
    ],
    gallery: [
      {
        src: marrakechImage,
        alt: "Marrakech, Morocco",
        caption: "Marrakech",
        width: 1600,
        height: 947,
      },
      {
        src: marrakechJemaaImage,
        alt: "Jemaa el-Fnaa square, Marrakech",
        caption: "Jemaa el-Fnaa",
        width: 1600,
        height: 1067,
      },
      {
        src: marrakechKoutoubiaImage,
        alt: "Koutoubia mosque, Marrakech",
        caption: "Koutoubia",
        width: 1600,
        height: 2133,
      },
    ],
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    region: "Southwestern Europe",
    description:
      "Tiled facades, tram bells and pastry stops between one hill and the next.",
    tagline: "Tiles, trams and pastry stops.",
    longDescription: [
      "Lisbon is a city of hills and light: azulejo facades, laundry lines and viewpoints (miradouros) at every turn.",
      "Ride the old trams, eat the custard tarts warm and give yourself an afternoon for Belém.",
    ],
    bestTime: "March to June, or September to October",
    idealStay: "3 to 4 days",
    coords: { lat: 38.7223, lng: -9.1393 },
    categories: ["cities", "beaches"],
    image: lisbonImage,
    width: 1600,
    height: 828,
    alt: "Lisbon, Portugal",
    featured: false,
    attractions: [
      {
        name: "Belém Tower",
        description:
          "The 16th-century fortified tower guarding the river mouth, a symbol of the age of discovery.",
        image: lisbonBelemTowerImage,
        alt: "Belém Tower, Lisbon",
        width: 1600,
        height: 1527,
      },
      {
        name: "Jerónimos Monastery",
        description:
          "A masterpiece of Manueline architecture, with a cloister worth the queue.",
        image: lisbonJeronimosImage,
        alt: "Jerónimos Monastery, Lisbon",
        width: 1600,
        height: 962,
      },
    ],
    gallery: [
      {
        src: lisbonImage,
        alt: "Lisbon, Portugal",
        caption: "Lisbon",
        width: 1600,
        height: 828,
      },
      {
        src: lisbonBelemTowerImage,
        alt: "Belém Tower, Lisbon",
        caption: "Belém Tower",
        width: 1600,
        height: 1527,
      },
      {
        src: lisbonJeronimosImage,
        alt: "Jerónimos Monastery, Lisbon",
        caption: "Jerónimos Monastery",
        width: 1600,
        height: 962,
      },
    ],
  },
  {
    id: "hanoi",
    name: "Hanoi",
    country: "Vietnam",
    region: "Southeast Asia",
    description:
      "Old-quarter bustle, lakeside mornings and a bowl of pho for every hour of the day.",
    tagline: "Old-quarter bustle and lakeside calm.",
    longDescription: [
      "Hanoi balances noise and stillness: motorbike rivers around the old quarter, then quiet lakes and shaded courtyards a street away.",
      "Eat where the stools are small: pho in the morning, bun cha at noon, coffee by the lake in the afternoon.",
    ],
    bestTime: "October to April",
    idealStay: "3 to 4 days",
    coords: { lat: 21.0278, lng: 105.8342 },
    categories: ["cities", "nature"],
    image: hanoiImage,
    width: 1600,
    height: 854,
    alt: "Hanoi, Vietnam",
    featured: false,
    attractions: [
      {
        name: "Hoàn Kiếm Lake",
        description:
          "The city's green heart, with Turtle Tower and the red Húc Bridge to Ngọc Sơn temple.",
        image: hanoiHoanKiemImage,
        alt: "Turtle Tower on Hoàn Kiếm Lake, Hanoi",
        width: 1536,
        height: 1320,
      },
      {
        name: "Temple of Literature",
        description:
          "Vietnam's first university, a series of courtyards dedicated to Confucius.",
        image: hanoiTempleOfLiteratureImage,
        alt: "Temple of Literature, Hanoi",
        width: 1600,
        height: 746,
      },
    ],
    gallery: [
      {
        src: hanoiImage,
        alt: "Hanoi, Vietnam",
        caption: "Hanoi",
        width: 1600,
        height: 854,
      },
      {
        src: hanoiHoanKiemImage,
        alt: "Turtle Tower on Hoàn Kiếm Lake, Hanoi",
        caption: "Hoàn Kiếm Lake",
        width: 1536,
        height: 1320,
      },
      {
        src: hanoiTempleOfLiteratureImage,
        alt: "Temple of Literature, Hanoi",
        caption: "Temple of Literature",
        width: 1600,
        height: 746,
      },
    ],
  },
  {
    id: "reykjavik",
    name: "Reykjavík",
    country: "Iceland",
    region: "Northern Europe",
    description:
      "A small capital at the edge of the wild: lava fields, hot springs and long summer light.",
    tagline: "A small capital at the edge of the wild.",
    longDescription: [
      "Reykjavík is compact enough to walk in a day and strange enough to remember for years: corrugated houses, geothermal steam and mountains across the water.",
      "Use it as a base for the greatest hits: hot springs, waterfalls and long summer light.",
    ],
    bestTime: "June to August, or September to March for the aurora",
    idealStay: "3 to 5 days",
    coords: { lat: 64.1466, lng: -21.9426 },
    categories: ["nature", "adventure"],
    image: reykjavikImage,
    width: 1600,
    height: 1060,
    alt: "Reykjavík, Iceland",
    featured: false,
    attractions: [
      {
        name: "Hallgrímskirkja",
        description:
          "The concrete church that rises like basalt columns above the city, with an observation tower.",
        image: reykjavikHallgrimskirkjaImage,
        alt: "Hallgrímskirkja church, Reykjavík",
        width: 1318,
        height: 1157,
      },
      {
        name: "Gullfoss",
        description:
          "The Golden Falls, a two-tiered waterfall on the Golden Circle route.",
        image: reykjavikGullfossImage,
        alt: "Gullfoss waterfall, Iceland",
        width: 1695,
        height: 1010,
      },
    ],
    gallery: [
      {
        src: reykjavikImage,
        alt: "Reykjavík, Iceland",
        caption: "Reykjavík",
        width: 1600,
        height: 1060,
      },
      {
        src: reykjavikHallgrimskirkjaImage,
        alt: "Hallgrímskirkja church, Reykjavík",
        caption: "Hallgrímskirkja",
        width: 1318,
        height: 1157,
      },
      {
        src: reykjavikGullfossImage,
        alt: "Gullfoss waterfall, Iceland",
        caption: "Gullfoss",
        width: 1695,
        height: 1010,
      },
    ],
  },
  {
    id: "patagonia",
    name: "Patagonia",
    country: "Argentina",
    region: "South America",
    description:
      "Granite spires, blue glaciers and wind that makes every view feel earned.",
    tagline: "Granite spires and wind-earned views.",
    longDescription: [
      "Patagonia is vastness made personal: glaciers calving into lakes, granite towers that catch the dawn and trails that go as far as you like.",
      "Base yourself in El Chaltén for hikes, or El Calafate for the Perito Moreno glacier.",
    ],
    bestTime: "November to March, the southern summer",
    idealStay: "7 to 10 days",
    coords: { lat: -49.3315, lng: -72.8863 },
    categories: ["mountains", "adventure", "nature"],
    image: patagoniaImage,
    width: 1600,
    height: 2133,
    alt: "Fitz Roy, Patagonia",
    featured: false,
    attractions: [
      {
        name: "Fitz Roy",
        description:
          "The iconic granite peak above El Chaltén, framed by lakes and lenga forest on the Laguna de los Tres trail.",
        image: patagoniaFitzRoyImage,
        alt: "Fitz Roy mountain, Patagonia",
        width: 1600,
        height: 2133,
      },
      {
        name: "Perito Moreno Glacier",
        description:
          "One of the few advancing glaciers in the world, with boardwalks facing its blue walls.",
        image: patagoniaPeritoMorenoImage,
        alt: "Perito Moreno Glacier, Patagonia",
        width: 1600,
        height: 686,
      },
    ],
    gallery: [
      {
        src: patagoniaImage,
        alt: "Fitz Roy, Patagonia",
        caption: "Patagonia",
        width: 1600,
        height: 2133,
      },
      {
        src: patagoniaFitzRoyImage,
        alt: "Fitz Roy mountain, Patagonia",
        caption: "Fitz Roy",
        width: 1600,
        height: 2133,
      },
      {
        src: patagoniaPeritoMorenoImage,
        alt: "Perito Moreno Glacier, Patagonia",
        caption: "Perito Moreno",
        width: 1600,
        height: 686,
      },
      {
        src: patagoniaElChaltenImage,
        alt: "El Chaltén village, Patagonia",
        caption: "El Chaltén",
      },
    ],
  },
];

export const featuredDestinations = destinations.filter(
  (destination) => destination.featured
);

/** Look up a single destination by id; null when it does not exist. */
export function getDestinationById(id) {
  if (!id) return null;
  return destinations.find((destination) => destination.id === id) ?? null;
}

/** Destinations sharing the most categories with `destination`, best first. */
export function getRelatedDestinations(destination, limit = 3) {
  if (!destination) return [];

  return destinations
    .filter((candidate) => candidate.id !== destination.id)
    .map((candidate) => ({
      candidate,
      score: candidate.categories.filter((category) =>
        destination.categories.includes(category)
      ).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
