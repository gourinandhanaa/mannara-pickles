/**
 * MANNARA Pickles — everything you are likely to change lives in this file.
 * Leave a value as '' when you don't have it yet; the site shows a graceful placeholder.
 */

export interface ProductDetail {
  label: string
  /** Leave '' until confirmed. */
  value: string
  /** Adds a "contact us on WhatsApp" link below the value. */
  askMore?: boolean
}

export interface Product {
  id: string
  name: string
  localName: string
  description: string
  image: string
  imageAlt: string
  /** Prices in rupees. Shown on the card and sent to Google, so keep them current. */
  sizes: { label: string; price: number }[]
  details: ProductDetail[]
  /** JPG or PNG used by search engines (they need a fixed, non-animated picture). */
  searchImage: string
}

export const site = {
  name: 'MANNARA Pickles',
  shortName: 'MANNARA',
  tagline: 'Rooted in tradition. Made with love.',

  /**
   * Production domain, no trailing slash. Replace the placeholder once you buy one.
   * While it ends in '.example', canonical, share-image and sitemap links are held back.
   */
  url: 'https://www.your-domain.example',

  seo: {
    title: 'MANNARA Pickles | Homemade South Indian Mango Pickles from Gudalur',
    description:
      'Discover traditional homemade South Indian pickles from MANNARA, crafted with love in Gudalur, Nilgiris, Tamil Nadu.',
    /** Used for link previews. Replace with a 1200×630 JPG or PNG (SVG is not shown by most apps). */
    shareImage: '/images/share.jpg',
    shareImageAlt: 'MANNARA Pickles: a jar of homemade Kadumanga mango pickle from Gudalur',
  },

  location: {
    town: 'Gudalur',
    district: 'Nilgiris',
    state: 'Tamil Nadu',
    country: 'India',
  },

  contact: {
    /** Country code + number, digits only. Example format: '91XXXXXXXXXX'. */
    whatsappNumber: '919585015411',
    generalMessage: 'Hello MANNARA! I would like to know more about your pickles.',
    productMessage: (productName: string) =>
      `Hello MANNARA! I would like to enquire about your ${productName}. Could you share the price and availability?`,
  },

  /** Shown under each product and in the contact section. Set to '' to hide. */
  shippingNote: 'Shipping charges are extra and depend on your location.',

  social: {
    /** Full profile URL. */
    instagram: 'https://www.instagram.com/mannara_pickles',
  },

  /** Swap these for your own photographs (put files in public/images). */
  images: {
    hero: {
      src: '/images/hero.svg',
      alt: 'Illustration of a jar of MANNARA homemade Kadumanga mango pickle with tender mangoes, in front of the Gudalur hills',
    },
    story: {
      src: '/images/story.svg',
      alt: 'Illustration of a home among the misty green hills of Gudalur, Nilgiris, at sunrise',
    },
  },

  products: [
    {
      id: 'kadumanga',
      name: 'Kadumanga Pickle',
      localName: 'Traditional mango pickle',
      description:
        'A homemade mango pickle made with small tender mangoes. A South Indian favourite: bright, bold and ready to sit beside a warm plate of rice or a bowl of curd rice.',
      image: '/images/kadumanga.svg',
      imageAlt: 'Illustration of a jar of Kadumanga pickle, a traditional South Indian tender mango pickle by MANNARA',
      searchImage: '/images/kadumanga.jpg',
      sizes: [
        { label: '250 g packet', price: 199 },
        { label: '500 g jar', price: 339 },
        { label: '1 kg jar', price: 599 },
      ],
      details: [
        { label: 'Ingredients', value: 'Small tender mango, chilli, mustard, fenugreek and salt. No added water.' },
        { label: 'Shelf life', value: '3 months from packing. Refrigerate once opened.', askMore: true },
      ],
    },
  ] satisfies Product[],
}
