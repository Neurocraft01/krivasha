export interface Product {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  category?: string;
  inStock?: boolean;
  originalPrice?: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: "Masaba’s Luxe Indulgence Hamper",
    price: 12999,
    formattedPrice: '₹12,999',
    image: '/Masaba_s_Luxe_Indulgence_Hamper_1.jpg.jpeg',
    rating: 4.5,
    reviews: 4,
    description: "Indulge in luxury with Masaba's curated hamper, featuring exquisite treats and elegant gifts perfect for any special occasion.",
    category: "Best Seller"
  },
  {
    id: '2',
    name: "Out Doors with Anamika Khanna",
    price: 10999,
    formattedPrice: '₹10,999',
    image: '/OutDoorswithAnamikaKhannaNew_1457747_1.png.jpeg',
    rating: 4.7,
    reviews: 7,
    description: "Experience the outdoors with style. This hamper by Anamika Khanna brings together nature-inspired gifts for the adventurous soul.",
    category: "Best Seller"
  },
  {
    id: '3',
    name: "The Select by Anamika Khanna",
    price: 15399,
    formattedPrice: '₹15,399',
    image: '/The_Select_by_Anamika_Khanna.png',
    rating: 4.8,
    reviews: 5,
    description: "A selection of premium items curated by Anamika Khanna, designed to impress and delight.",
    category: "Best Seller"
  },
  {
    id: '4',
    name: "Self Care Hamper by Masaba",
    price: 11499,
    formattedPrice: '₹11,499',
    image: '/SELF_CARE_HAMPER_BY_MASABA_1.jpg.jpeg',
    rating: 4.75,
    reviews: 4,
    description: "Pamper yourself or a loved one with this self-care hamper, filled with soothing essentials for a relaxing experience.",
    category: "Best Seller"
  },
];

export const curatedGifts = [
  { name: 'Birthday Selection', image: '/Birthday_5963d1eb-2d99-46c2-883c-8df2a903e7b5_300x.jpg.jpeg', link: '/collections/birthday' },
  { name: 'Anniversary Range', image: '/Annivarsary_300x.jpg.jpeg', link: '/collections/anniversary' },
  { name: 'Home Decor', image: '/Home_Decor_300x.jpg.jpeg', link: '/collections/home-decor' },
  { name: 'Couple Games', image: '/Couple_Games_e8b632e6-8f16-4a4f-ad6c-0ff820ac1c0f_300x.jpg.jpeg', link: '/collections/couple-games' },
];

export const treasuredConnections = [
  { name: 'For Her', image: '/Pink_Perfection_1.webp.jpeg', link: '/collections/for-her' },
  { name: 'For Him', image: '/For_Him_15638a8d-7212-46f8-a13d-c597411cbb43.jpg.jpeg', link: '/collections/for-him' },
  { name: 'Corporate Connection', image: '/Corporate_Connections.webp.jpeg', link: '/collections/corporate' },
  { name: 'Kids & Babies', image: '/Kids_Babies.jpg.jpeg', link: '/collections/kids-babies' },
];

export const occasions = [
  { name: 'Birthday', icon: '/Birthday.svg', link: '/collections/birthday' },
  { name: 'Anniversary', icon: '/Anniversary.svg', link: '/collections/anniversary' },
  { name: 'Housewarming', icon: '/Housewarming.svg', link: '/collections/housewarming' },
  { name: 'Weddings', icon: '/Weddings.svg', link: '/collections/weddings' },
  { name: 'Baby Shower', icon: '/Baby_Shower.svg', link: '/collections/baby-shower' },
  { name: 'Congratulations', icon: '/Congratulations.svg', link: '/collections/congratulations' },
];
