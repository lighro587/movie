export interface Movie {
  id: string;
  title: string;
  description: string;
  category: string[];
  rating: number;
  duration: string;
  imagePath: string;
  releaseYear: number;
}

export const movies: Movie[] = [
  {
    id: "john-wick-4",
    title: "John Wick: Chapter 4",
    description: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    category: ["Action", "Thriller"],
    rating: 4.8,
    duration: "2h 49m",
    imagePath: "/images/john.png",
    releaseYear: 2023,
  },
  {
    id: "la-la-land",
    title: "La La Land",
    description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
    category: ["Romance", "Drama", "Music"],
    rating: 4.5,
    duration: "2h 8m",
    imagePath: "/images/lala.png",
    releaseYear: 2016,
  },
  {
    id: "the-dark-knight",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    category: ["Action", "Crime", "Drama"],
    rating: 4.9,
    duration: "2h 32m",
    imagePath: "/images/john.png",
    releaseYear: 2008,
  },
  {
    id: "inception",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    category: ["Action", "Sci-Fi", "Adventure"],
    rating: 4.8,
    duration: "2h 28m",
    imagePath: "/images/lala.png",
    releaseYear: 2010,
  }
];
