export type DietTag = "V" | "GF" | "NF";

export type Flavor =
  | "chunk"
  | "cocoa"
  | "caramel"
  | "cream"
  | "espresso"
  | "matcha"
  | "berry"
  | "citrus";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  desc: string;
  note?: string;
  tags?: DietTag[];
  flavor: Flavor;
  /** real photo basename in /public/photos (falls back to flavor art) */
  img?: string;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  items: MenuItem[];
};

export const TAG_LABELS: Record<DietTag, string> = {
  V: "Vegan",
  GF: "Gluten-free",
  NF: "Nut-free",
};

export const MENU: MenuCategory[] = [
  {
    id: "cookies",
    label: "Signature Cookies",
    blurb: "Baked in small trays all day. If the rack is empty, another tray is minutes away.",
    items: [
      {
        id: "brown-butter-chunk",
        name: "The Brown Butter Chunk",
        price: 4.5,
        desc: "Our signature. Brown butter, 70% dark chocolate, flaky salt.",
        note: "The cookie that started the shop. Best eaten within an hour of the oven — ask what time the next tray lands.",
        tags: ["NF"],
        flavor: "chunk",
        img: "cookie-stack",
        popular: true,
      },
      {
        id: "miso-caramel",
        name: "Miso Caramel",
        price: 4.75,
        desc: "Sweet, salty, a little mysterious. White miso caramel folded through vanilla dough.",
        note: "Our head baker's favorite. The miso comes from a small brewery two towns over.",
        tags: ["NF"],
        flavor: "caramel",
        img: "caramel-cookies",
        popular: true,
      },
      {
        id: "pistachio-white",
        name: "Pistachio & White Chocolate",
        price: 4.75,
        desc: "Roasted pistachios, ivory chocolate, a whisper of orange zest.",
        flavor: "matcha",
      },
      {
        id: "double-dutch",
        name: "Double Dutch Cocoa",
        price: 4.5,
        desc: "Dutch cocoa dough around molten dark chocolate. For the serious.",
        tags: ["NF"],
        flavor: "cocoa",
      },
      {
        id: "oatmeal",
        name: "Oatmeal, Actually Good",
        price: 4.25,
        desc: "Toasted oats, tart cherries, brown sugar. No raisins were harmed.",
        tags: ["V", "NF"],
        flavor: "caramel",
      },
      {
        id: "gf-chunk",
        name: "Almond Flour Chocolate Chip",
        price: 4.75,
        desc: "Gluten-free and proud of it. Almond flour, dark chips, sea salt.",
        tags: ["GF"],
        flavor: "chunk",
      },
    ],
  },
  {
    id: "bakes",
    label: "Bakes & Pastries",
    blurb: "Laminated, proofed, and pulled fresh every morning from 7 AM.",
    items: [
      {
        id: "croissant",
        name: "Butter Croissant",
        price: 4.25,
        desc: "Twenty-seven layers of cultured butter. Audibly crisp.",
        tags: ["NF"],
        flavor: "cream",
        img: "croissant",
        popular: true,
      },
      {
        id: "morning-bun",
        name: "Cardamom Morning Bun",
        price: 5.0,
        desc: "Croissant dough, cardamom sugar, burnished edges.",
        tags: ["NF"],
        flavor: "caramel",
      },
      {
        id: "banana-bread",
        name: "Roasted Banana Bread",
        price: 4.5,
        desc: "Bananas roasted until jammy, olive oil crumb, seed crunch top.",
        tags: ["V"],
        flavor: "cocoa",
      },
      {
        id: "galette",
        name: "Seasonal Fruit Galette",
        price: 6.0,
        desc: "Whatever the market did best this week, in a rye crust.",
        flavor: "berry",
      },
      {
        id: "cinnamon-knot",
        name: "Cinnamon Knot",
        price: 4.75,
        desc: "Hand-tied brioche, Saigon cinnamon, cream cheese glaze.",
        tags: ["NF"],
        flavor: "chunk",
      },
    ],
  },
  {
    id: "espresso",
    label: "Espresso",
    blurb: "Two single origins on the bar, rotated with the seasons. Dialed in twice a day.",
    items: [
      {
        id: "espresso",
        name: "Espresso",
        price: 3.25,
        desc: "Straight, honest, beautifully sour-sweet.",
        tags: ["V", "GF", "NF"],
        flavor: "espresso",
      },
      {
        id: "cortado",
        name: "Cortado",
        price: 4.0,
        desc: "Half espresso, half steamed milk. The professional's pour.",
        tags: ["GF", "NF"],
        flavor: "caramel",
      },
      {
        id: "flat-white",
        name: "Flat White",
        price: 4.5,
        desc: "Velvet-textured milk over a double shot.",
        tags: ["GF", "NF"],
        flavor: "cream",
        img: "barista",
        popular: true,
      },
      {
        id: "latte",
        name: "Latte",
        price: 4.75,
        desc: "Classic proportions. Oat, almond, or whole.",
        tags: ["GF"],
        flavor: "cream",
      },
      {
        id: "mocha",
        name: "House Mocha",
        price: 5.25,
        desc: "Espresso with our own dark drinking chocolate, barely sweet.",
        tags: ["GF", "NF"],
        flavor: "cocoa",
      },
      {
        id: "filter",
        name: "Batch Filter",
        price: 3.5,
        desc: "Today's origin, brewed on the hour.",
        tags: ["V", "GF", "NF"],
        flavor: "espresso",
      },
    ],
  },
  {
    id: "drinks",
    label: "Not Coffee",
    blurb: "For the second visit of the day, or the friend who came for you, not the espresso.",
    items: [
      {
        id: "cold-brew",
        name: "Cold Brew",
        price: 4.75,
        desc: "Steeped 18 hours, served over one large, serious ice cube.",
        tags: ["V", "GF", "NF"],
        flavor: "espresso",
      },
      {
        id: "matcha",
        name: "Matcha Latte",
        price: 5.25,
        desc: "Ceremonial grade, whisked to order. Iced or hot.",
        tags: ["GF", "NF"],
        flavor: "matcha",
        img: "matcha",
      },
      {
        id: "chai",
        name: "Masala Chai",
        price: 4.75,
        desc: "Steeped whole spices, black tea, honey. No syrup in sight.",
        tags: ["GF", "NF"],
        flavor: "caramel",
      },
      {
        id: "cocoa",
        name: "The Cocoa",
        price: 4.5,
        desc: "Melted dark chocolate and milk. Adults order it more than kids.",
        tags: ["GF", "NF"],
        flavor: "cocoa",
        img: "cocoa",
      },
      {
        id: "lemonade",
        name: "Pressed Lemonade",
        price: 4.0,
        desc: "Sharp, barely sweet, very cold.",
        tags: ["V", "GF", "NF"],
        flavor: "citrus",
        img: "lemonade",
      },
    ],
  },
  {
    id: "little-ones",
    label: "Little Ones",
    blurb: "For the smallest regulars. Served with the same care, at kid height.",
    items: [
      {
        id: "babyccino",
        name: "Babyccino",
        price: 1.5,
        desc: "Warm frothed milk with cocoa dust. A rite of passage.",
        tags: ["GF", "NF"],
        flavor: "cream",
      },
      {
        id: "mini-chunk",
        name: "Mini Chunk Cookie",
        price: 2.0,
        desc: "The Brown Butter Chunk, scaled for small hands.",
        tags: ["NF"],
        flavor: "chunk",
      },
      {
        id: "milk-flight",
        name: "Cookie & Milk Flight",
        price: 6.5,
        desc: "Three mini cookies, one cold glass of milk, zero rules.",
        tags: ["NF"],
        flavor: "cream",
        popular: true,
      },
    ],
  },
  {
    id: "seasonal",
    label: "This Season",
    blurb: "Here for the summer, then gone. Don't say we didn't warn you.",
    items: [
      {
        id: "strawberry-short",
        name: "Strawberry Shortcake Cookie",
        price: 5.0,
        desc: "Roasted strawberries, vanilla bean glaze, shortbread crumble.",
        tags: ["NF"],
        flavor: "berry",
        img: "strawberry-cookies",
        popular: true,
      },
      {
        id: "honey-lavender",
        name: "Iced Honey Lavender Latte",
        price: 5.75,
        desc: "Local honey, a restrained hand with the lavender.",
        tags: ["GF", "NF"],
        flavor: "citrus",
      },
    ],
  },
];

export const ALL_ITEMS: MenuItem[] = MENU.flatMap((c) => c.items);

export function findItem(id: string): MenuItem | undefined {
  return ALL_ITEMS.find((i) => i.id === id);
}

export function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`;
}
