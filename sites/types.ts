export type DemoNavItem = {
  label: string;
  href: string;
};

export type DemoAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

export type DemoStat = {
  value: string;
  label: string;
};

export type DemoPageMeta = {
  title: string;
  description: string;
};

export type DemoInfoItem = {
  label: string;
  value: string;
};

export type DemoMenuItem = {
  name: string;
  description: string;
  price: string;
  image?: string;
  tags?: string[];
};

export type DemoMenuCategory = {
  title: string;
  description: string;
  items: DemoMenuItem[];
};

export type DemoTheme = {
  primary: string;
  cream: string;
  mint: string;
  lavender: string;
  charcoal: string;
  background: string;
  surface: string;
  panel: string;
  panelStrong: string;
  border: string;
  borderSoft: string;
  muted: string;
  pageWashA: string;
  pageWashB: string;
  announcementBg: string;
  announcementBorder: string;
  pillBg: string;
  tagBg: string;
  ctaPointBg: string;
  heroCardBg: string;
  buttonText: string;
  buttonSecondaryText: string;
  buttonShadow: string;
};

export type DemoSiteConfig = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  previewPath: string;
  logo: string;
  announcement: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  theme: DemoTheme;
  location: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
    fullAddress: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  navigation: DemoNavItem[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    supportText: string;
    actions: DemoAction[];
    highlights: DemoStat[];
  };
  home: {
    featuredHeading: {
      eyebrow: string;
      title: string;
      description: string;
    };
    aboutPreview: {
      eyebrow: string;
      title: string;
      description: string;
      secondary: string;
      metrics: DemoInfoItem[];
    };
    visitPreview: {
      eyebrow: string;
      title: string;
      description: string;
      action: DemoAction;
    };
  };
  about: {
    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };
    paragraphs: string[];
    metrics: DemoInfoItem[];
  };
  visit: {
    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };
    hours: DemoInfoItem[];
    notes: string[];
    action: DemoAction;
  };
  menu: {
    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };
    featuredDrinks: DemoMenuItem[];
    categories: DemoMenuCategory[];
    toppings: string[];
  };
  pages: {
    home: DemoPageMeta;
    menu: DemoPageMeta;
    about: DemoPageMeta;
    visit: DemoPageMeta;
  };
};
