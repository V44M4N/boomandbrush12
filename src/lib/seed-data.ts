export const assetImage = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=82`;

export const defaultSiteSettings = {
  brandName: "Boom & Brush",
  metaTitle: "Boom & Brush",
  metaDescription: "Art prints, merchandise, original art, commissions, letters, and crochet amigurumi.",
  announcementText: "Free domestic shipping on creative drops above Rs. 2,500",
  heroEyebrow: "Creative shop",
  heroTitle: "Art for soft walls and everyday rituals.",
  heroBody:
    "Prints, illustrated merchandise, original artwork, commissions, letters, and handmade crochet amigurumi shaped in a warm, minimal creative language.",
  heroCta: "Shop the collection",
  heroImage: assetImage("photo-1541961017774-22349e4a1262"),
  categoriesHeading: "Shop by category",
  categoriesBody: "A quiet art-first browsing flow, expanded for handmade crochet amigurumi.",
  featuredHeading: "Featured work",
  featuredBody: "Limited drops, prints, merch, original pieces, and handmade objects ready to ship.",
  footerBody: "Art objects, tender prints, custom work, and handmade pieces from Boom & Brush.",
  footerStudioHeading: "Studio",
  newsletterPlaceholder: "Email address",
  newsletterButton: "Join"
};

export const seedCategories = [
  {
    name: "Prints",
    slug: "prints",
    description: "Archival art prints, postcards, and editions for quiet corners and lived-in walls.",
    heroImage: assetImage("photo-1513519245088-0e12902e5a38"),
    sortOrder: 1
  },
  {
    name: "Merchandise",
    slug: "merchandise",
    description: "Wearable and usable objects carrying soft, expressive illustrated worlds.",
    heroImage: assetImage("photo-1503341455253-b2e723bb3dbb"),
    sortOrder: 2
  },
  {
    name: "Original Art",
    slug: "original-art",
    description: "One-of-one works, sketches, paintings, and creative originals.",
    heroImage: assetImage("photo-1460661419201-fd4cecdf8a8b"),
    sortOrder: 3
  },
  {
    name: "Commission Work",
    slug: "commission-work",
    description: "Custom posters, live sketching, personal pieces, and future client showcases.",
    heroImage: assetImage("photo-1513364776144-60967b0f800f"),
    sortOrder: 4
  },
  {
    name: "Letters",
    slug: "letters",
    description: "Notes, updates, and slower fragments from the making process.",
    heroImage: assetImage("photo-1519682337058-a94d519337bc"),
    sortOrder: 5
  },
  {
    name: "Crochet Amigurumi",
    slug: "crochet-amigurumi",
    description: "Handmade crochet characters and tiny companions, created in the same gentle visual language.",
    heroImage: assetImage("photo-1618354691373-d851c5c3a990"),
    sortOrder: 6
  }
];

export const seedProducts = [
  {
    name: "What is beauty? Art Print",
    slug: "what-is-beauty-art-print",
    description: "A textured print for soft rooms and sharper feelings.",
    pricePaise: 50000,
    stock: 24,
    featured: true,
    active: true,
    images: [assetImage("photo-1541961017774-22349e4a1262")],
    categorySlug: "prints"
  },
  {
    name: "Khilna Art Print",
    slug: "khilna-art-print",
    description: "Botanical tones and expressive linework on premium matte paper.",
    pricePaise: 50000,
    stock: 18,
    featured: true,
    active: true,
    images: [assetImage("photo-1513519245088-0e12902e5a38")],
    categorySlug: "prints"
  },
  {
    name: "Ek Ladki Ko Dekha Toh Aisa Laga Art Print",
    slug: "ek-ladki-ko-dekha-toh-aisa-laga-art-print",
    description: "A cinematic print with warm nostalgia and gentle motion.",
    pricePaise: 50000,
    stock: 15,
    featured: true,
    active: true,
    images: [assetImage("photo-1460661419201-fd4cecdf8a8b")],
    categorySlug: "prints"
  },
  {
    name: "Blushes Art Print",
    slug: "art-print-blushes",
    description: "A compact print with a tender palette and intimate composition.",
    pricePaise: 35000,
    stock: 30,
    featured: true,
    active: true,
    images: [assetImage("photo-1500530855697-b586d89ba3ee")],
    categorySlug: "prints"
  },
  {
    name: "Zip Tote Bag",
    slug: "tote-bag-zipper",
    description: "Illustrated zipper tote with everyday capacity and creative charm.",
    pricePaise: 90000,
    stock: 12,
    featured: true,
    active: true,
    images: [assetImage("photo-1503342217505-b0a15ec3261c")],
    categorySlug: "merchandise"
  },
  {
    name: "Unisex Terry Oversized Tee",
    slug: "unisex-terry-oversized-tee",
    description: "Oversized tee with a clean illustration placement and relaxed fit.",
    pricePaise: 160000,
    stock: 9,
    featured: true,
    active: true,
    images: [assetImage("photo-1515886657613-9f3515b0c78f")],
    categorySlug: "merchandise"
  },
  {
    name: "Bloom Single Sticker",
    slug: "bloom-single-sticker",
    description: "A glossy single sticker for notebooks, laptops, and small rituals.",
    pricePaise: 15000,
    stock: 60,
    featured: false,
    active: true,
    images: [assetImage("photo-1491933382434-500287f9b54b")],
    categorySlug: "merchandise"
  },
  {
    name: "Curves Original Art",
    slug: "curves-original-art",
    description: "A one-of-one original work from the Boom & Brush archive.",
    pricePaise: 550000,
    stock: 1,
    featured: true,
    active: true,
    images: [assetImage("photo-1513364776144-60967b0f800f")],
    categorySlug: "original-art"
  },
  {
    name: "Ink Ramen Illustration",
    slug: "ink-ramen-illustration-original-art",
    description: "Original ink drawing with warm domestic detail and personality.",
    pricePaise: 420000,
    stock: 1,
    featured: false,
    active: true,
    images: [assetImage("photo-1452802447250-470a88ac82bc")],
    categorySlug: "original-art"
  },
  {
    name: "Charcoal Live Sketching",
    slug: "charcoal-live-sketching-physical-event",
    description: "Book a live sketching slot for an intimate physical event.",
    pricePaise: 300000,
    stock: 5,
    featured: true,
    active: true,
    images: [assetImage("photo-1455390582262-044cdead277a")],
    categorySlug: "commission-work"
  },
  {
    name: "Boom & Brush Letter Subscription",
    slug: "boom-brush-letter-subscription",
    description: "Receive occasional illustrated notes, launches, and thoughtful creative updates.",
    pricePaise: 0,
    stock: 999,
    featured: false,
    active: true,
    images: [assetImage("photo-1519682337058-a94d519337bc")],
    categorySlug: "letters"
  },
  {
    name: "Tiny Bloom Amigurumi",
    slug: "tiny-bloom-amigurumi",
    description: "A handmade crochet character with embroidered details and soft filling.",
    pricePaise: 120000,
    stock: 8,
    featured: true,
    active: true,
    images: [assetImage("photo-1618354691438-25bc04584c23")],
    categorySlug: "crochet-amigurumi"
  },
  {
    name: "Pocket Moon Amigurumi",
    slug: "pocket-moon-amigurumi",
    description: "Small crochet companion, hand finished and gift wrapped.",
    pricePaise: 95000,
    stock: 10,
    featured: true,
    active: true,
    images: [assetImage("photo-1618354691551-44de113f0164")],
    categorySlug: "crochet-amigurumi"
  }
];

export const seedShowcases = [
  {
    id: "commission-placeholder-1",
    title: "Custom Poster Space",
    description: "Upload client poster mockups, event artwork, or finished commission photographs from the admin panel.",
    imageUrl: assetImage("photo-1455390582262-044cdead277a"),
    sortOrder: 1,
    active: true
  },
  {
    id: "commission-placeholder-2",
    title: "Future Project Showcase",
    description: "A flexible gallery tile reserved for new campaign visuals and client case studies.",
    imageUrl: null,
    sortOrder: 2,
    active: true
  }
];
