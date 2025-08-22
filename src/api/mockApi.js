import dj1 from "../assets/img/dj1.jpeg";
import dj2 from "../assets/img/dj2.jpeg";
import photo1 from "../assets/img/photo1.jpeg";
import photo2 from "../assets/img/photo2.jpeg";

export const services = [
  {
    id: 1,
    name: "DJ Beats",
    category: "DJ",
    price: 500,
    rating: 4.5,
    location: "New York",
    images: [dj1, dj2],
    availability: ["2025-08-25", "2025-08-26"],
    reviews: [
      { id: 1, name: "Alice", rating: 5, comment: "Awesome DJ!" },
    ],
  },
  {
    id: 2,
    name: "Pro Photographer",
    category: "Photographer",
    price: 800,
    rating: 4.7,
    location: "Los Angeles",
    images: [photo1, photo2],
    availability: ["2025-08-27", "2025-08-28"],
    reviews: [],
  },
];
