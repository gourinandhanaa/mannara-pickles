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
  details: ProductDetail[]
}

export const site = {
  name: 'MANNARA Pickles',
  shortName: 'MANNARA',
  tagline: 'Rooted in tradition. Made with love.',

  /** Your live domain, e.g. 'https://www.example.com'. Enables canonical and share-image tags. */
  url: '',

  seo: {
    title: 'MANNARA Pickles | Homemade South Indian Pickles from Gudalur, Nilgiris',
    description:
      'MANNARA is a small homemade pickle brand from Gudalur in the Nilgiris. Discover our traditional Kadumanga (raw mango) pickle and enquire on WhatsApp.',
    /** Used for link previews. Replace with a 1200×630 JPG or PNG (SVG is not shown by most apps). */
    shareImage: '/images/share.jpg',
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
      alt: 'Illustration of a jar of Kadumanga mango pickle with raw mangoes, set against the hills',
    },
    story: {
      src: '/images/story.svg',
      alt: 'Illustration of the misty green hills of Gudalur at sunrise',
    },
  },

  products: [
    {
      id: 'kadumanga',
      name: 'Kadumanga Pickle',
      localName: 'Raw mango pickle',
      description:
        'A South Indian favourite made with raw mango: bright, bold and ready to sit beside a warm plate of rice or a bowl of curd rice.',
      image: '/images/kadumanga.svg',
      imageAlt: 'Illustration of a jar of Kadumanga raw mango pickle',
      details: [
        { label: '250 g packet', value: '₹199' },
        { label: '500 g jar', value: '₹339' },
        { label: '1 kg jar', value: '₹599' },
        { label: 'Ingredients', value: 'Small tender mango, chilli, mustard, fenugreek and salt. No added water.' },
        { label: 'Shelf life', value: '3 months from packing. Refrigerate once opened.', askMore: true },
      ],
    },
  ] satisfies Product[],
}
