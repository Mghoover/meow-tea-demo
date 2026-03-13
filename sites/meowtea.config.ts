import type { DemoSiteConfig } from "./types";

const featuredDrinks = [
  {
    name: "Brown Sugar Milk Tea",
    description: "Signature caramelized brown sugar swirl with black tea, milk, and warm tapioca pearls.",
    price: "$6.95",
    image: "/images/meowtea/brown-sugar.svg",
    tags: ["Best Seller", "Tapioca Boba"],
  },
  {
    name: "Thai Milk Tea",
    description: "Bold Thai tea with creamy sweetness and the smooth finish regulars come back for.",
    price: "$6.50",
    image: "/images/meowtea/thai-tea.svg",
    tags: ["Classic", "Custom Sweetness"],
  },
  {
    name: "Strawberry Milk Tea",
    description: "Fresh strawberry flavor folded into silky milk tea for a bright pastel favorite.",
    price: "$6.75",
    image: "/images/meowtea/strawberry.svg",
    tags: ["Fruit Forward", "Popping Boba"],
  },
  {
    name: "Matcha Milk Tea",
    description: "Earthy ceremonial-style matcha blended with milk for a balanced, creamy sip.",
    price: "$6.95",
    image: "/images/meowtea/matcha.svg",
    tags: ["Matcha", "Grass Jelly"],
  },
  {
    name: "Taro Milk Tea",
    description: "Sweet taro with a smooth vanilla finish and a soft lavender hue.",
    price: "$6.75",
    image: "/images/meowtea/taro.svg",
    tags: ["House Favorite", "Pudding"],
  },
  {
    name: "Cream Brulee Milk Tea",
    description: "Rich milk tea crowned with torched cream foam for dessert energy in a cup.",
    price: "$7.25",
    image: "/images/meowtea/brown-sugar.svg",
    tags: ["Cream Foam", "Dessert Drink"],
  },
  {
    name: "Oreo Milk Tea",
    description: "Chocolate cookie crumble and creamy milk tea blended into a sweet snackable drink.",
    price: "$7.10",
    image: "/images/meowtea/strawberry.svg",
    tags: ["Cookies", "Whipped Cream"],
  },
  {
    name: "Pistachio Milk Tea",
    description: "Nutty pistachio flavor with a smooth milk tea base and a lightly roasted finish.",
    price: "$7.25",
    image: "/images/meowtea/matcha.svg",
    tags: ["Specialty", "Cream Foam"],
  },
] as const;

export const meowTeaSite: DemoSiteConfig = {
  slug: "meowtea",
  name: "Meow Tea",
  category: "Bubble Tea / Coffee Shop",
  tagline: "Florence's Favorite Boba Spot",
  description:
    "Fresh milk tea, fruit tea, and specialty drinks made to order. Coffee starts at 7AM. Boba starts at 10AM.",
  previewPath: "/",
  logo: "/images/meowtea/logo.svg",
  announcement: "Coffee starts at 7AM. Boba starts at 10AM. Fresh drinks made to order all day.",
  seo: {
    title: "Meow Tea | Bubble Tea & Coffee in Florence SC",
    description:
      "Meow Tea serves handcrafted bubble tea, fruit tea, coffee, and specialty drinks in Florence, South Carolina.",
    keywords: [
      "boba tea Florence SC",
      "bubble tea Florence SC",
      "milk tea Florence South Carolina",
      "Thai milk tea Florence",
      "matcha milk tea Florence",
      "boba near me Florence SC",
    ],
  },
  theme: {
    primary: "#FFC0CB",
    cream: "#F7E7CE",
    mint: "#A8E6CF",
    lavender: "#6C5CE7",
    charcoal: "#3D3D3D",
    background: "#fffaf7",
    surface: "#fff2ee",
    panel: "rgba(255, 255, 255, 0.84)",
    panelStrong: "#fff9f3",
    border: "rgba(61, 61, 61, 0.14)",
    borderSoft: "rgba(61, 61, 61, 0.08)",
    muted: "rgba(61, 61, 61, 0.72)",
    pageWashA: "rgba(255, 192, 203, 0.52)",
    pageWashB: "rgba(168, 230, 207, 0.44)",
    announcementBg: "rgba(247, 231, 206, 0.88)",
    announcementBorder: "rgba(108, 92, 231, 0.15)",
    pillBg: "rgba(255, 255, 255, 0.72)",
    tagBg: "rgba(168, 230, 207, 0.28)",
    ctaPointBg: "rgba(255, 192, 203, 0.18)",
    heroCardBg: "#fffefb",
    buttonText: "#3D3D3D",
    buttonSecondaryText: "#ffffff",
    buttonShadow: "0 18px 36px rgba(108, 92, 231, 0.18)",
  },
  location: {
    streetAddress: "960 Pamplico Hwy",
    city: "Florence",
    state: "SC",
    postalCode: "29505",
    fullAddress: "960 Pamplico Hwy, Florence, SC 29505",
  },
  contact: {
    phone: "(843) 555-0195",
    email: "hello@meowtea-demo.com",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Visit", href: "/visit" },
  ],
  hero: {
    eyebrow: "Bubble tea and coffee in Florence, South Carolina",
    title: "Florence's Favorite Boba Spot",
    description: "Fresh milk tea, fruit tea, and specialty drinks made to order.",
    supportText: "Coffee starts at 7AM. Boba starts at 10AM.",
    actions: [
      { label: "View Menu", href: "/menu", variant: "primary" },
      { label: "Visit Us", href: "/visit", variant: "secondary" },
    ],
    highlights: [
      { value: "Made Fresh", label: "Milk tea, fruit tea, and coffee to order" },
      { value: "8+", label: "Featured drinks ready for customization" },
      { value: "Florence", label: "Easy stop on Pamplico Hwy" },
    ],
  },
  home: {
    featuredHeading: {
      eyebrow: "Featured Drinks",
      title: "Colorful favorites that look as good as they sip",
      description:
        "The Meow Tea lineup balances classic milk tea, playful flavors, and dessert-style specialties built for repeat visits.",
    },
    aboutPreview: {
      eyebrow: "About Meow Tea",
      title: "A playful boba shop with a serious drink lineup",
      description:
        "Meow Tea is a Florence favorite for handcrafted bubble tea, fruit tea, and specialty drinks.",
      secondary:
        "From classic Thai milk tea to creative flavors like Oreo and Cream Brulee milk tea, every drink is made fresh and customizable with toppings.",
      metrics: [
        { label: "Drink Focus", value: "Milk tea, fruit tea, coffee, and house specialties" },
        { label: "Vibe", value: "Playful, pastel, and cat-themed without feeling childish" },
        { label: "Customization", value: "Boba, jellies, pudding, aloe, and cream add-ons" },
      ],
    },
    visitPreview: {
      eyebrow: "Visit Us",
      title: "An easy coffee run in the morning and a boba stop later in the day",
      description:
        "Find Meow Tea at 960 Pamplico Hwy in Florence for morning coffee, afternoon fruit tea, and customizable milk tea all week.",
      action: { label: "Visit Us Today", href: "/visit", variant: "ghost" },
    },
  },
  about: {
    heading: {
      eyebrow: "About",
      title: "Fresh drinks, flexible toppings, and a shop identity that feels memorable",
      description:
        "This demo positions Meow Tea as a modern local favorite with strong visual branding and a clear reason to visit throughout the day.",
    },
    paragraphs: [
      "Meow Tea is a Florence favorite for handcrafted bubble tea, fruit tea, and specialty drinks.",
      "From classic Thai milk tea to creative flavors like Oreo and Cream Brulee milk tea, every drink is made fresh and customizable with toppings.",
      "Whether you're stopping in for morning coffee or an afternoon milk tea, Meow Tea is the perfect place to relax and sip something delicious.",
    ],
    metrics: [
      { label: "Shop Style", value: "Modern, cat-themed, and built around soft pastel color" },
      { label: "Morning Draw", value: "Coffee service begins at 7AM" },
      { label: "Afternoon Draw", value: "Boba service starts at 10AM with customizable toppings" },
    ],
  },
  visit: {
    heading: {
      eyebrow: "Visit",
      title: "Stop by for coffee, stay for boba, and make Meow Tea part of the weekly routine",
      description:
        "The visit page keeps the essentials easy to scan: address, map placement, hours, and a clear invitation to drop in.",
    },
    hours: [
      { label: "Monday - Thursday", value: "7:00 AM - 8:00 PM" },
      { label: "Friday", value: "7:00 AM - 9:00 PM" },
      { label: "Saturday", value: "10:00 AM - 9:00 PM" },
      { label: "Sunday", value: "10:00 AM - 6:00 PM" },
    ],
    notes: [
      "Coffee service begins at 7:00 AM daily for early morning stops.",
      "Boba service begins at 10:00 AM with the full topping bar available.",
      "Embedded map area is intentionally shown as a styled placeholder for demo presentation.",
    ],
    action: { label: "Visit Us Today", href: "https://maps.google.com/?q=960+Pamplico+Hwy+Florence+SC+29505" },
  },
  menu: {
    heading: {
      eyebrow: "Menu",
      title: "Built for quick favorites, flavor discovery, and high-repeat drink orders",
      description:
        "This menu structure is organized for a modern bubble tea shop, with featured drinks up front and clear categories for fast scanning on mobile or desktop.",
    },
    featuredDrinks: [...featuredDrinks],
    categories: [
      {
        title: "Milk Tea",
        description: "Classic house favorites with creamy texture, optional toppings, and familiar flavor anchors.",
        items: [...featuredDrinks.slice(0, 8)],
      },
      {
        title: "Fruit Tea",
        description: "Lighter, brighter options with tea bases that work especially well for popping boba and jellies.",
        items: [
          {
            name: "Mango Green Tea",
            description: "Bright mango and jasmine green tea served over ice.",
            price: "$6.25",
            image: "/images/meowtea/strawberry.svg",
            tags: ["Popping Boba", "Refreshing"],
          },
          {
            name: "Peach Lychee Fruit Tea",
            description: "Peach and lychee with floral finish and lychee jelly.",
            price: "$6.25",
            image: "/images/meowtea/strawberry.svg",
            tags: ["Lychee Jelly", "Floral"],
          },
          {
            name: "Passionfruit Tea",
            description: "Tangy passionfruit tea with aloe or popping boba.",
            price: "$6.10",
            image: "/images/meowtea/matcha.svg",
            tags: ["Aloe", "Tart"],
          },
          {
            name: "Strawberry Jasmine Fruit Tea",
            description: "Crisp jasmine tea and strawberry notes with fresh finish.",
            price: "$6.30",
            image: "/images/meowtea/strawberry.svg",
            tags: ["House Favorite", "Popping Boba"],
          },
        ],
      },
      {
        title: "Specialty Drinks",
        description: "Signature builds with extra texture, dessert energy, and premium flavor combinations.",
        items: [
          featuredDrinks[5],
          featuredDrinks[6],
          featuredDrinks[7],
          {
            name: "Cat Cloud Soda",
            description: "Sparkling soda with fruit syrup, whipped cream, and popping pearls.",
            price: "$6.85",
            image: "/images/meowtea/strawberry.svg",
            tags: ["Sparkling", "Whipped Cream"],
          },
        ],
      },
      {
        title: "Coffee",
        description: "Morning-friendly favorites that widen the shop's daily visit window.",
        items: [
          {
            name: "House Iced Coffee",
            description: "Smooth cold coffee with cream and your choice of syrup.",
            price: "$4.95",
            image: "/images/meowtea/coffee.svg",
            tags: ["Starts at 7AM", "Iced"],
          },
          {
            name: "Brown Sugar Latte",
            description: "Espresso with brown sugar syrup and creamy milk.",
            price: "$5.60",
            image: "/images/meowtea/coffee.svg",
            tags: ["Espresso", "Sweet"],
          },
          {
            name: "Vanilla Latte",
            description: "Classic espresso and vanilla with a soft milk finish.",
            price: "$5.40",
            image: "/images/meowtea/coffee.svg",
            tags: ["Morning Favorite", "Hot or Iced"],
          },
          {
            name: "Caramel Cold Brew",
            description: "Cold brew with caramel drizzle and optional cream foam.",
            price: "$5.85",
            image: "/images/meowtea/coffee.svg",
            tags: ["Cold Brew", "Cream Foam"],
          },
        ],
      },
      {
        title: "Hot Drinks",
        description: "Comfort drinks for cooler days without sacrificing the shop's flavor identity.",
        items: [
          {
            name: "Hot Matcha Latte",
            description: "Steamed milk and matcha with a smooth, earthy finish.",
            price: "$5.95",
            image: "/images/meowtea/matcha.svg",
            tags: ["Hot", "Matcha"],
          },
          {
            name: "Hot Thai Tea",
            description: "Sweet and spiced Thai tea served hot.",
            price: "$5.50",
            image: "/images/meowtea/thai-tea.svg",
            tags: ["Hot", "Classic"],
          },
          {
            name: "Hot Milk Tea",
            description: "Simple black milk tea for a mellow afternoon break.",
            price: "$5.25",
            image: "/images/meowtea/brown-sugar.svg",
            tags: ["Hot", "Custom Sweetness"],
          },
          {
            name: "Hot Mocha",
            description: "Espresso, chocolate, and steamed milk finished with foam.",
            price: "$5.95",
            image: "/images/meowtea/coffee.svg",
            tags: ["Hot", "Chocolate"],
          },
        ],
      },
      {
        title: "Desserts & Snacks",
        description: "Small add-on purchases that pair naturally with dessert drinks and afternoon orders.",
        items: [
          {
            name: "Macaron Pair",
            description: "Rotating pastel macarons for a light, photo-friendly add-on.",
            price: "$4.50",
            image: "/images/meowtea/snack.svg",
            tags: ["Sweet", "Shareable"],
          },
          {
            name: "Mochi Waffle Bites",
            description: "Chewy waffle bites with powdered sugar and dip cup.",
            price: "$5.95",
            image: "/images/meowtea/snack.svg",
            tags: ["Warm", "Snack"],
          },
          {
            name: "Cheesecake Cup",
            description: "Creamy cheesecake cup topped with cookie crumble.",
            price: "$5.75",
            image: "/images/meowtea/snack.svg",
            tags: ["Dessert", "Rich"],
          },
          {
            name: "Pocky & Cookie Box",
            description: "A quick sweet pairing for milk tea or coffee runs.",
            price: "$3.95",
            image: "/images/meowtea/snack.svg",
            tags: ["Grab-and-Go", "Treat"],
          },
        ],
      },
    ],
    toppings: [
      "Tapioca Boba",
      "Popping Boba",
      "Grass Jelly",
      "Lychee Jelly",
      "Aloe",
      "Pudding",
      "Cream Foam",
      "Whipped Cream",
    ],
  },
  pages: {
    home: {
      title: "Meow Tea",
      description:
        "Playful bubble tea and coffee demo site for Meow Tea in Florence, South Carolina.",
    },
    menu: {
      title: "Menu",
      description:
        "Browse Meow Tea's milk tea, fruit tea, specialty drinks, coffee, and desserts in Florence, SC.",
    },
    about: {
      title: "About",
      description:
        "Learn how Meow Tea is positioned as a playful, modern bubble tea and coffee shop in Florence.",
    },
    visit: {
      title: "Visit",
      description:
        "Find Meow Tea at 960 Pamplico Hwy in Florence, SC with hours, location details, and visit information.",
    },
  },
};
