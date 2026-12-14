// Sample content for the restaurant. Shaped like the records a later step will save.

export type Dish = { id: string; name: string; description: string; price: number; photoKey?: string };
export type MenuCategory = { id: string; name: string; note?: string; dishes: Dish[] };
export type OpeningDay = { day: string; open: string; close: string } | { day: string; closed: true };

export const restaurant = {
  name: "Olive & Ember",
  tagline: "Wood-fire cooking, olive oil and a long table.",
  intro:
    "A neighbourhood kitchen built around one open fire. We cook what the season gives us, slowly, and bring it to the table to share.",
  currency: "€",
  // Left empty until the owner gives them: an empty value hides its row.
  phone: "",
  address: "",
  instagram: "",
  email: "",
};

export const openingHours: OpeningDay[] = [
  { day: "Monday", closed: true },
  { day: "Tuesday", open: "12:00", close: "22:00" },
  { day: "Wednesday", open: "12:00", close: "22:00" },
  { day: "Thursday", open: "12:00", close: "22:00" },
  { day: "Friday", open: "12:00", close: "23:30" },
  { day: "Saturday", open: "11:00", close: "23:30" },
  { day: "Sunday", open: "11:00", close: "21:00" },
];

export const menu: MenuCategory[] = [
  {
    id: "starters",
    name: "To start",
    dishes: [
      { id: "flatbread", name: "Ember flatbread", description: "Blistered in the oven, brushed with garlic oil and thyme.", price: 6.5, photoKey: "flatbread" },
      { id: "salad", name: "Market salad", description: "Tomatoes, cucumber, red onion, olives and sheep's cheese.", price: 9, photoKey: "salad" },
      { id: "hummus", name: "Smoked hummus", description: "Chickpeas, tahini, charred lemon and good olive oil.", price: 8 },
    ],
  },
  {
    id: "mains",
    name: "From the fire",
    dishes: [
      { id: "sea-bass", name: "Whole sea bass", description: "Grilled over vine wood with fennel and lemon butter.", price: 26, photoKey: "grilled-fish" },
      { id: "lamb", name: "Slow lamb shoulder", description: "Roasted for six hours, served with pickled onions and flatbread.", price: 24, photoKey: "lamb" },
      { id: "vegetables", name: "Fire-roasted vegetables", description: "Aubergine, peppers and courgette with walnut sauce.", price: 17 },
    ],
  },
  {
    id: "sweet",
    name: "Something sweet",
    dishes: [
      { id: "baklava", name: "Pistachio baklava", description: "Thin pastry, local honey, roasted pistachios.", price: 7, photoKey: "dessert" },
      { id: "rice-pudding", name: "Baked rice pudding", description: "Scorched on top, with a spoon of fig jam.", price: 6.5 },
    ],
  },
  {
    id: "drinks",
    name: "To drink",
    dishes: [
      { id: "tea", name: "Tulip glass tea", description: "Strong, hot and refilled for free.", price: 2.5, photoKey: "drink" },
      { id: "lemonade", name: "House lemonade", description: "Mint, lemon and a little honey.", price: 4.5 },
    ],
  },
];

export const featuredDishIds = ["sea-bass", "lamb", "baklava"];

export function formatPrice(price: number): string {
  const value = Number.isInteger(price) ? String(price) : price.toFixed(2);
  return `${restaurant.currency}${value}`;
}

export const story = {
  title: "One fire, one long table.",
  lead: "Olive & Ember started with a simple idea: cook everything on real fire and put it in the middle of the table.",
  paragraphs: [
    "The menu follows the market. When the fish is good we cook fish, and when the lamb is better we cook lamb. Nothing is rushed: the fire sets the pace, and so do the people around it.",
    "We cook in a small open kitchen so you can see the flames, smell the thyme and watch your dinner arrive. Plates are made to be shared, passed along and finished together.",
    "Stay as long as you like. The tea is always hot and the table is always long enough for one more chair.",
  ],
  photo: "/images/dining-hero.jpg",
  photoAlt: "A laid table with glasses and a shared dish in warm light",
  principles: [
    { title: "Real fire", text: "Vine wood and embers, never shortcuts." },
    { title: "The season", text: "We cook what the market gives us." },
    { title: "The table", text: "Food to share, served in the middle." },
  ],
};
