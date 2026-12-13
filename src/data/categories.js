import beachesImage from "../assets/images/category-beaches.jpg";
import mountainsImage from "../assets/images/category-mountains.jpg";
import citiesImage from "../assets/images/category-cities.jpg";
import natureImage from "../assets/images/category-nature.jpg";
import adventureImage from "../assets/images/category-adventure.jpg";

/**
 * Travel categories. Stage 2 will use these to filter destinations.
 */
export const categories = [
  {
    id: "beaches",
    name: "Beaches",
    caption: "Salt, sand and slow afternoons",
    image: beachesImage,
    width: 1280,
    height: 960,
    alt: "Beach scenery",
  },
  {
    id: "mountains",
    name: "Mountains",
    caption: "Thin air, wide views",
    image: mountainsImage,
    width: 1280,
    height: 996,
    alt: "Alpine mountains",
  },
  {
    id: "cities",
    name: "Cities",
    caption: "Streets with a pulse",
    image: citiesImage,
    width: 1280,
    height: 1021,
    alt: "City view",
  },
  {
    id: "nature",
    name: "Nature",
    caption: "Wild places, untouched",
    image: natureImage,
    width: 1280,
    height: 1049,
    alt: "Nature landscape",
  },
  {
    id: "adventure",
    name: "Adventure",
    caption: "Go further than planned",
    image: adventureImage,
    width: 1600,
    height: 1067,
    alt: "Hiking trail in the mountains",
  },
];
