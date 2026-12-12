export const SEARCH_INDEX = [
  { name: 'Abayas', tag: 'Textured & Everyday', url: '/abayas' },
  { name: 'Hijabs', tag: 'Chiffon & Modal', url: '/hijabs' },
  { name: 'Quilted Bags', tag: 'Hand-Woven Totes', url: '/bags' },
  { name: 'Accessories', tag: 'Finishing Touches', url: '/accessories' },
];

export const HOME_CATEGORIES = [
  {
    key: 'abayas',
    title: 'Abayas',
    subtitle: 'Textured & Everyday',
    image: '/images/categories/Abhaya.jpeg',
    alt: 'Abhayas',
    to: '/abayas',
  },
  {
    key: 'hijabs',
    title: 'Hijabs',
    subtitle: 'Chiffon & Modal',
    image: '/images/categories/Hijab.jpeg',
    alt: 'Hijabs',
    to: '/hijabs',
  },
  {
    key: 'bags',
    title: 'Quilted Bags',
    subtitle: 'Hand-Woven Totes',
    image: '/images/categories/Bags.jpeg',
    alt: 'Quilted Bags',
    to: '/bags',
  },
  {
    key: 'accessories',
    title: 'Accessories',
    subtitle: null,
    image: '/images/categories/acc.jpg',
    alt: 'Accessories',
    to: '/accessories',
  },
];

export const STORY_VIDEOS = [
  '/videos/story/video1.mp4',
  '/videos/story/video2.mp4',
  '/videos/story/video3.mp4',
  '/videos/story/video4.mp4',
];

export const CATEGORIES_DATA = {
  abayas: {
    key: 'abayas',
    pageTitle: 'Abayas — Nazaakat by Saniya',
    breadcrumbLabel: 'Abayas',
    categoryName: 'Abayas',
    eyebrow: 'The Abaya Edit',
    heroTitle: 'Six Silhouettes, One Philosophy',
    heroSubtitle:
      'Choose your colour and size below — every abaya is cut from soft, breathable fabric and finished by hand.',
    sizeLabel: 'Size',
    sizeVariant: 'abayas',
    sizes: ['S', 'M', 'L', 'XL'],
    products: [
      {
        image: '/images/products/abayas/c1.jpeg',
        gallery: [
          '/images/products/abayas/c1.jpeg',
          '/images/products/abayas/c1-2.jpeg',
          '/images/products/abayas/c1-3.jpeg',
          '/images/products/abayas/c1-4.jpeg',
        ],
        name: 'Everyday Abaya',
        tag: 'Soft Crepe',
        description:
          'An easy, everyday abaya cut from soft, breathable crepe with a relaxed drape. Finished with delicate floral embroidery on the sleeves for a quiet touch of detail.',
        price: 2499,
        originalPrice: 2999,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Olive', label: 'Olive', swatch: '#6E7350' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
        ],
      },
      {
        image: '/images/products/abayas/c2.jpeg',
        gallery: [
          '/images/products/abayas/c2.jpeg',
          '/images/products/abayas/c2-2.jpeg',
          '/images/products/abayas/c2-3.jpeg',
          '/images/products/abayas/c2-4.jpeg',
        ],
        name: 'Textured Abaya',
        tag: 'Woven Detail',
        description:
          'A richly textured abaya with intricate embroidered sleeves, cut for a flowing, elegant silhouette. Ideal for evening gatherings and festive occasions.',
        price: 2899,
        originalPrice: 3499,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Rust', label: 'Rust', swatch: '#A85C3B' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
        ],
      },
      {
        image: '/images/products/abayas/c3.jpeg',
        gallery: [
          '/images/products/abayas/c3.jpeg',
          '/images/products/abayas/c3-2.jpeg',
          '/images/products/abayas/c3-3.jpeg',
          '/images/products/abayas/c3-4.jpeg',
        ],
        name: 'Open Front Abaya',
        tag: 'Layered Look',
        description:
          'A layered, open-front abaya designed to be worn over your favourite pieces underneath. Beaded sleeve detail adds a refined finishing touch.',
        price: 3199,
        originalPrice: 3799,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Rose', label: 'Rose', swatch: '#C89B92' },
        ],
      },
      {
        image: '/images/products/abayas/c4.jpeg',
        gallery: [
          '/images/products/abayas/c4.jpeg',
          '/images/products/abayas/c4-2.jpeg',
          '/images/products/abayas/c4-3.jpeg',
          '/images/products/abayas/c4-4.jpeg',
        ],
        name: 'Embellished Abaya',
        tag: 'Hand Embroidery',
        description:
          'Hand-embroidered detailing along the neckline and hem gives this abaya a special-occasion feel, while the fabric stays soft and comfortable all day.',
        price: 3899,
        originalPrice: 4599,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Gold', label: 'Gold', swatch: '#B08D4F' },
        ],
      },
      {
        image: '/images/products/abayas/c5.jpeg',
        gallery: [
          '/images/products/abayas/c5.jpeg',
          '/images/products/abayas/c5-2.jpeg',
          '/images/products/abayas/c5-3.jpeg',
          '/images/products/abayas/c5-4.jpeg',
        ],
        name: 'Kimono Abaya',
        tag: 'Relaxed Fit',
        description:
          'A relaxed, kimono-inspired cut with wide sleeves and an open drape, perfect for layering over everyday outfits without feeling restrictive.',
        price: 2799,
        originalPrice: 3199,
        colors: [
          { key: 'Olive', label: 'Olive', swatch: '#6E7350' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
        ],
      },
      {
        image: '/images/products/abayas/c6.jpeg',
        gallery: [
          '/images/products/abayas/c6.jpeg',
          '/images/products/abayas/c6-2.jpeg',
          '/images/products/abayas/c6-3.jpeg',
          '/images/products/abayas/c6-4.jpeg',
        ],
        name: 'Closed Abaya',
        tag: 'Structured Silhouette',
        description:
          'A structured, closed-front abaya with a tailored fit through the shoulders. Beaded sleeve panels bring a subtle shimmer to a clean, modern shape.',
        price: 2999,
        originalPrice: 3499,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
          { key: 'Rust', label: 'Rust', swatch: '#A85C3B' },
        ],
      },
    ],
  },

  hijabs: {
    key: 'hijabs',
    pageTitle: 'Hijabs — Nazaakat by Saniya',
    breadcrumbLabel: 'Hijabs',
    categoryName: 'Hijabs',
    eyebrow: 'The Hijab Edit',
    heroTitle: 'Six Fabrics, Endlessly Restyled',
    heroSubtitle:
      'Choose your colour and length below — from everyday chiffon to soft modal jersey, each hijab is finished by hand.',
    sizeLabel: 'Length',
    sizeVariant: 'hijabs',
    sizes: ['170cm', '180cm', '200cm', '220cm'],
    products: [
      {
        image: '/images/products/hijabs/h1.jpeg',
        gallery: [
          '/images/products/hijabs/h1.jpeg',
          '/images/products/hijabs/h1-2.jpeg',
          '/images/products/hijabs/h1-3.jpeg',
          '/images/products/hijabs/h1-4.jpeg',
        ],
        name: 'Chiffon Hijab',
        tag: 'Everyday Chiffon',
        description:
          'A lightweight, everyday chiffon hijab with a soft drape and matte finish. Breathable enough for all-day wear, with a gentle fall that holds its shape without slipping.',
        price: 599,
        originalPrice: 799,
        colors: [
          { key: 'Blush', label: 'Blush', swatch: '#C89B92' },
          { key: 'Olive', label: 'Olive', swatch: '#6E7350' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
        ],
      },
      {
        image: '/images/products/hijabs/h2.jpeg',
        gallery: [
          '/images/products/hijabs/h2.jpeg',
          '/images/products/hijabs/h2-2.jpeg',
          '/images/products/hijabs/h2-3.jpeg',
          '/images/products/hijabs/h2-4.jpeg',
        ],
        name: 'Modal Hijab',
        tag: 'Soft Jersey',
        description:
          'A soft, stretch modal jersey hijab that moves with you. No pins needed to keep it in place, with a smooth, non-slip texture that feels light against the skin.',
        price: 649,
        originalPrice: 849,
        colors: [
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
          { key: 'Rose', label: 'Rose', swatch: '#C89B92' },
        ],
      },
      {
        image: '/images/products/hijabs/h3.jpeg',
        gallery: [
          '/images/products/hijabs/h3.jpeg',
          '/images/products/hijabs/h3-2.jpeg',
          '/images/products/hijabs/h3-3.jpeg',
          '/images/products/hijabs/h3-4.jpeg',
        ],
        name: 'Georgette Hijab',
        tag: 'Crinkle Texture',
        description:
          'A textured crinkle georgette hijab with just the right amount of body — it holds a soft wrap beautifully without needing extra pins, perfect for warmer days.',
        price: 699,
        originalPrice: 899,
        colors: [
          { key: 'Rust', label: 'Rust', swatch: '#A85C3B' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
        ],
      },
      {
        image: '/images/products/hijabs/h4.jpeg',
        gallery: [
          '/images/products/hijabs/h4.jpeg',
          '/images/products/hijabs/h4-2.jpeg',
          '/images/products/hijabs/h4-3.jpeg',
          '/images/products/hijabs/h4-4.jpeg',
        ],
        name: 'Silk-Feel Hijab',
        tag: 'Premium Finish',
        description:
          'A premium silk-feel hijab with a subtle sheen and fluid drape, made for special occasions. Finished edges keep it looking polished through the evening.',
        price: 999,
        originalPrice: 1299,
        colors: [
          { key: 'Gold', label: 'Gold', swatch: '#B08D4F' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
        ],
      },
      {
        image: '/images/products/hijabs/h5.jpeg',
        gallery: [
          '/images/products/hijabs/h5.jpeg',
          '/images/products/hijabs/h5-2.jpeg',
          '/images/products/hijabs/h5-3.jpeg',
          '/images/products/hijabs/h5-4.jpeg',
        ],
        name: 'Instant Hijab',
        tag: 'Pull-On, No Pins',
        description:
          'A ready-to-wear instant hijab that pulls on in seconds — no pins, no wrapping. Ideal for busy mornings while still looking neatly styled all day.',
        price: 749,
        originalPrice: 949,
        colors: [
          { key: 'Olive', label: 'Olive', swatch: '#6E7350' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
        ],
      },
      {
        image: '/images/products/hijabs/h6.jpeg',
        gallery: [
          '/images/products/hijabs/h6.jpeg',
          '/images/products/hijabs/h6-2.jpeg',
          '/images/products/hijabs/h6-3.jpeg',
          '/images/products/hijabs/h6-4.jpeg',
        ],
        name: 'Printed Hijab',
        tag: 'Signature Pattern',
        description:
          'A signature printed hijab in a soft chiffon base, bringing a touch of pattern to an everyday essential without losing its easy, breathable drape.',
        price: 799,
        originalPrice: 999,
        colors: [
          { key: 'Rose', label: 'Rose', swatch: '#C89B92' },
          { key: 'Rust', label: 'Rust', swatch: '#A85C3B' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
        ],
      },
    ],
  },

  bags: {
    key: 'bags',
    pageTitle: 'Quilted Bags — Nazaakat by Saniya',
    breadcrumbLabel: 'Quilted Bags',
    categoryName: 'Quilted Bags',
    eyebrow: 'Quilted Bags',
    heroTitle: 'Hand-Woven, Made To Carry',
    heroSubtitle:
      'Choose your colour and size below — every bag is hand-quilted with a sturdy chain strap and a soft, structured shape.',
    sizeLabel: 'Size',
    sizeVariant: 'bags',
    sizes: ['Mini', 'Regular', 'Large'],
    products: [
      {
        image: '/images/products/bags/b1.jpeg',
        gallery: [
          '/images/products/bags/b1.jpeg',
          '/images/products/bags/b1-2.jpeg',
          '/images/products/bags/b1-3.jpeg',
          '/images/products/bags/b1-4.jpeg',
        ],
        name: 'Classic Quilted Tote',
        tag: 'Hand-Woven',
        description:
          'A hand-quilted tote with a structured base and soft woven texture, finished with a gold-tone chain strap. Roomy enough for everyday essentials, elegant enough for evenings out.',
        price: 1899,
        originalPrice: 2399,
        colors: [
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
          { key: 'Wine', label: 'Wine', swatch: '#6E1F2A' },
          { key: 'Cream', label: 'Cream', swatch: '#EDE3D0' },
        ],
      },
      {
        image: '/images/products/bags/b2.jpeg',
        gallery: [
          '/images/products/bags/b2.jpeg',
          '/images/products/bags/b2-2.jpeg',
          '/images/products/bags/b2-3.jpeg',
          '/images/products/bags/b2-4.jpeg',
        ],
        name: 'Woven Crossbody',
        tag: 'Hand-Knit',
        description:
          'A compact, hand-knit crossbody bag with an adjustable chain strap. Lightweight and easy to style, with a secure clasp closure to keep your essentials in place.',
        price: 1699,
        originalPrice: 2099,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Wine', label: 'Wine', swatch: '#6E1F2A' },
        ],
      },
      {
        image: '/images/products/bags/b3.jpeg',
        gallery: [
          '/images/products/bags/b3.jpeg',
          '/images/products/bags/b3-2.jpeg',
          '/images/products/bags/b3-3.jpeg',
          '/images/products/bags/b3-4.jpeg',
        ],
        name: 'Mini Top-Handle Bag',
        tag: 'Structured Mini',
        description:
          'A petite top-handle bag with a structured silhouette and detachable chain strap, so you can carry it by hand or wear it crossbody depending on the occasion.',
        price: 1999,
        originalPrice: 2499,
        colors: [
          { key: 'Cream', label: 'Cream', swatch: '#EDE3D0' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
        ],
      },
      {
        image: '/images/products/bags/b4.jpeg',
        gallery: [
          '/images/products/bags/b4.jpeg',
          '/images/products/bags/b4-2.jpeg',
          '/images/products/bags/b4-3.jpeg',
          '/images/products/bags/b4-4.jpeg',
        ],
        name: 'Chain Strap Satchel',
        tag: 'Everyday Carry',
        description:
          'A mid-size satchel with a woven quilted body and a sturdy gold chain strap, built for daily wear with enough room for a phone, wallet and keys.',
        price: 2199,
        originalPrice: 2699,
        colors: [
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
          { key: 'Wine', label: 'Wine', swatch: '#6E1F2A' },
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
        ],
      },
      {
        image: '/images/products/bags/b5.jpeg',
        gallery: [
          '/images/products/bags/b5.jpeg',
          '/images/products/bags/b5-2.jpeg',
          '/images/products/bags/b5-3.jpeg',
          '/images/products/bags/b5-4.jpeg',
        ],
        name: 'Structured Clutch',
        tag: 'Evening Wear',
        description:
          'A structured hand-woven clutch with a hidden magnetic clasp, sized to carry just the essentials for an evening out. Comes with a slim optional chain strap.',
        price: 1599,
        originalPrice: 1999,
        colors: [
          { key: 'Cream', label: 'Cream', swatch: '#EDE3D0' },
          { key: 'Wine', label: 'Wine', swatch: '#6E1F2A' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
        ],
      },
      {
        image: '/images/products/bags/b6.jpeg',
        gallery: [
          '/images/products/bags/b6.jpeg',
          '/images/products/bags/b6-2.jpeg',
          '/images/products/bags/b6-3.jpeg',
          '/images/products/bags/b6-4.jpeg',
        ],
        name: 'Everyday Shopper',
        tag: 'Oversized Tote',
        description:
          'A generously sized, hand-woven shopper tote for days when you need to carry a little more. Reinforced handles and a wide base keep it sturdy and shape-holding.',
        price: 2399,
        originalPrice: 2899,
        colors: [
          { key: 'Navy', label: 'Navy', swatch: '#232B45' },
          { key: 'Sand', label: 'Sand', swatch: '#C9B79C' },
          { key: 'Black', label: 'Black', swatch: '#2A241D' },
        ],
      },
    ],
  },

  accessories: {
    key: 'accessories',
    pageTitle: 'Accessories — Nazaakat by Saniya',
    breadcrumbLabel: 'Accessories',
    categoryName: 'Accessories',
    eyebrow: 'Accessories',
    heroTitle: 'Small Details, Finished By Hand',
    heroSubtitle:
      'Pearl hijab pins, brooches and hijab-friendly earrings — choose your colour and set size below.',
    sizeLabel: 'Pack Size',
    sizeVariant: 'accessories',
    sizes: ['Single', 'Set of 2', 'Set of 6', 'Set of 12'],
    products: [
      {
        image: '/images/products/accessories/a1.jpeg',
        gallery: [
          '/images/products/accessories/a1.jpeg',
          '/images/products/accessories/a1-2.jpeg',
          '/images/products/accessories/a1-3.jpeg',
          '/images/products/accessories/a1-4.jpeg',
        ],
        name: 'Pearl Hijab Pins — Set of 12',
        tag: 'Secure Grip',
        description:
          'A set of 12 pearl-tipped hijab pins in a mix of shades — Ocean Blue, Midnight Black, Blush Pink, Ivory Pearl, Soft Mint, Turquoise, Wine Red, Onyx Black, Mauve, White Pearl, Silver Grey and Champagne. A secure grip keeps your hijab in place all day.',
        price: 449,
        originalPrice: 599,
        colors: [
          { key: 'Pastel', label: 'Pastel Mix', swatch: '#C9B79C' },
          { key: 'Jewel', label: 'Jewel Mix', swatch: '#6E1F2A' },
          { key: 'Neutral', label: 'Neutral Mix', swatch: '#2A241D' },
        ],
      },
      {
        image: '/images/products/accessories/a2.jpeg',
        gallery: [
          '/images/products/accessories/a2.jpeg',
          '/images/products/accessories/a2-2.jpeg',
          '/images/products/accessories/a2-3.jpeg',
          '/images/products/accessories/a2-4.jpeg',
        ],
        name: 'Pearl Drop Brooch',
        tag: 'Statement Pin',
        description:
          'A single statement brooch finished with a cluster of pearls and crystal detailing, perfect for securing an abaya collar or gathering a hijab drape with a bit of sparkle.',
        price: 549,
        originalPrice: 699,
        colors: [
          { key: 'Silver', label: 'Silver', swatch: '#C8C8C8' },
          { key: 'Gold', label: 'Gold', swatch: '#B08D4F' },
        ],
      },
      {
        image: '/images/products/accessories/a3.jpeg',
        gallery: [
          '/images/products/accessories/a3.jpeg',
          '/images/products/accessories/a3-2.jpeg',
          '/images/products/accessories/a3-3.jpeg',
          '/images/products/accessories/a3-4.jpeg',
        ],
        name: 'Hijab-Friendly Studs',
        tag: 'Clip-On Earrings',
        description:
          'Clip-on pearl stud earrings designed to be worn comfortably under a hijab, with a secure, cushioned back so they stay put without pinching.',
        price: 399,
        originalPrice: 499,
        colors: [
          { key: 'Ivory', label: 'Ivory Pearl', swatch: '#EDE3D0' },
          { key: 'Rose', label: 'Rose', swatch: '#C89B92' },
          { key: 'Black', label: 'Onyx Black', swatch: '#2A241D' },
        ],
      },
      {
        image: '/images/products/accessories/a4.jpeg',
        gallery: [
          '/images/products/accessories/a4.jpeg',
          '/images/products/accessories/a4-2.jpeg',
          '/images/products/accessories/a4-3.jpeg',
          '/images/products/accessories/a4-4.jpeg',
        ],
        name: 'Crystal Cluster Pins',
        tag: 'Set of 6',
        description:
          'A set of 6 crystal-cluster hijab pins with a delicate sparkle, great for layering with your everyday pearl pins for a special occasion look.',
        price: 349,
        originalPrice: 449,
        colors: [
          { key: 'Clear', label: 'Clear', swatch: '#EDE3D0' },
          { key: 'Rose', label: 'Rose', swatch: '#C89B92' },
        ],
      },
      {
        image: '/images/products/accessories/a5.jpeg',
        gallery: [
          '/images/products/accessories/a5.jpeg',
          '/images/products/accessories/a5-2.jpeg',
          '/images/products/accessories/a5-3.jpeg',
          '/images/products/accessories/a5-4.jpeg',
        ],
        name: 'Pearl Hair Pin Duo',
        tag: 'Set of 2',
        description:
          'A duo of oversized pearl hair pins that double up as hijab accents, ideal for securing loose folds or adding a finishing touch to an updo underneath.',
        price: 299,
        originalPrice: 399,
        colors: [
          { key: 'Mint', label: 'Soft Mint', swatch: '#9FC2AE' },
          { key: 'Mauve', label: 'Mauve', swatch: '#9E7B7E' },
          { key: 'Grey', label: 'Silver Grey', swatch: '#B7B7B0' },
        ],
      },
      {
        image: '/images/products/accessories/a6.jpeg',
        gallery: [
          '/images/products/accessories/a6.jpeg',
          '/images/products/accessories/a6-2.jpeg',
          '/images/products/accessories/a6-3.jpeg',
          '/images/products/accessories/a6-4.jpeg',
        ],
        name: 'Premium Pin Gift Box',
        tag: 'Perfect Gift',
        description:
          'A curated gift box of premium hijab pins and one matching brooch, beautifully packaged and ready to gift for any occasion.',
        price: 799,
        originalPrice: 999,
        colors: [
          { key: 'Champagne', label: 'Champagne', swatch: '#D9C7A3' },
          { key: 'Onyx', label: 'Onyx Black', swatch: '#2A241D' },
        ],
      },
    ],
  },
};
