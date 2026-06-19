import perfume1 from "../assets/perfume1.jpg";
import perfume2 from "../assets/perfume2.jpg";
import perfume3 from "../assets/perfume3.jpg";
import perfume4 from "../assets/perfume4.jpg";

const perfumes = [
  {
    id: 1,
    name: "Midnight Noir",
    price: 3999,
    image: perfume1,
    category: "Woody",
    rating: 4.9,
    description:
      "A rich and mysterious fragrance with warm woody notes, crafted for elegant evenings and unforgettable moments.",
    topNotes: ["Bergamot", "Black Pepper"],
    heartNotes: ["Lavender", "Rose"],
    baseNotes: ["Sandalwood", "Musk"],
  },
  {
    id: 2,
    name: "Royal Amber",
    price: 4499,
    image: perfume2,
    category: "Amber",
    rating: 4.8,
    description:
      "An elegant amber fragrance with a luxurious blend of spices and sweet vanilla for a royal experience.",
    topNotes: ["Orange", "Cardamom"],
    heartNotes: ["Jasmine", "Amber"],
    baseNotes: ["Vanilla", "Patchouli"],
  },
  {
    id: 3,
    name: "Velvet Rose",
    price: 3499,
    image: perfume3,
    category: "Floral",
    rating: 4.7,
    description:
      "A romantic floral perfume with fresh rose petals and soft jasmine that creates a graceful signature scent.",
    topNotes: ["Pink Pepper", "Pear"],
    heartNotes: ["Rose", "Peony"],
    baseNotes: ["White Musk", "Cedarwood"],
  },
  {
    id: 4,
    name: "Ocean Mist",
    price: 3799,
    image: perfume4,
    category: "Fresh",
    rating: 4.8,
    description:
      "Inspired by the freshness of the sea with aquatic notes and citrus for an energetic everyday fragrance.",
    topNotes: ["Lemon", "Marine Notes"],
    heartNotes: ["Mint", "Lavender"],
    baseNotes: ["Oakmoss", "Amber"],
  },

];

export default perfumes;