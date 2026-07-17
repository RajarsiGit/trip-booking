export const destinations = [
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    price: 1249,
    rating: 4.9,
    reviews: 812,
    duration: "5 days",
    tag: "Popular",
    description:
      "Whitewashed cliffside villages, volcanic beaches, and unforgettable sunsets over the Aegean.",
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    price: 1599,
    rating: 4.8,
    reviews: 634,
    duration: "7 days",
    tag: "Trending",
    description:
      "Ancient temples, bamboo groves, and serene gardens tucked between mountains.",
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    price: 899,
    rating: 4.7,
    reviews: 1204,
    duration: "6 days",
    tag: "Best value",
    description:
      "Lush rice terraces, sacred temples, and world-class surf breaks await.",
  },
  {
    id: "banff",
    name: "Banff",
    country: "Canada",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    price: 1399,
    rating: 4.9,
    reviews: 512,
    duration: "5 days",
    tag: "Nature",
    description:
      "Turquoise glacial lakes ringed by the jagged peaks of the Canadian Rockies.",
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    image:
      "https://images.unsplash.com/photo-1553603227-2358aabe821e?auto=format&fit=crop&w=800&q=80",
    price: 749,
    rating: 4.6,
    reviews: 388,
    duration: "4 days",
    tag: "Culture",
    description:
      "Vibrant souks, ornate riads, and the buzzing energy of the Jemaa el-Fnaa.",
  },
  {
    id: "queenstown",
    name: "Queenstown",
    country: "New Zealand",
    image:
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
    price: 1799,
    rating: 4.9,
    reviews: 297,
    duration: "8 days",
    tag: "Adventure",
    description:
      "Bungee jumping, fjords, and alpine trails in the adventure capital of the world.",
  },
];

export function getDestination(id) {
  return destinations.find((d) => d.id === id);
}
