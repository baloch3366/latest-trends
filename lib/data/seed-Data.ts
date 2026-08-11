
export type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  category: string; // category name (will be mapped to ObjectId)
  images: {
    main: string;
    thumbnail: string;
    gallery: string[];
  };
  tags: string[];
  featured: boolean;
  status: "ACTIVE" | "INACTIVE" | "DRAFT";
  totalSold: number;
  avgRating?: number;
  numReviews?: number;
  variants: {
    sku: string;
    color?: string;
    size?: string;
    price: number;
    stock: number;
    image?: string;
  }[];
  basePrice?: number;
  baseInventory?: number;

};

// Helper to extract short description
const getShortDescription = (desc: string) =>
  desc.length > 100 ? desc.slice(0, 97) + '...' : desc;

// Helper to convert old images array to new images object
const toImagesObject = (oldImages: string[]) => ({
  main: oldImages[0] || '',
  thumbnail: oldImages[0] || '',
  gallery: oldImages.slice(1),
});


// Helper to determine status from isPublished
const getStatus = (isPublished: boolean): 'ACTIVE' | 'INACTIVE' | 'DRAFT' =>
  isPublished ? 'ACTIVE' : 'INACTIVE';

// Helper to generate variants from colors, sizes, price, and shared inventory
const generateVariants = (slug: string, colors: string[], sizes: string[], price: number, stock: number) => {
  const variants = [];
  for (const color of colors) {
    for (const size of sizes) {
      const sku = `${slug}-${color}-${size}`.toLowerCase().replace(/\s/g, '');
      variants.push({
        sku,
        color,
        size,
        price,
        stock,
        image: '',
      });
    }
  }
  return variants;
};

const products: SeedProduct[] = [
  // ========== T-SHIRTS ==========
// ========== T-SHIRTS ==========
{
  name: 'Nike Mens Slim-fit Long-Sleeve T-Shirt',
  slug: 'nike-mens-slim-fit-long-sleeve-t-shirt',
  description: 'Made with chemicals safer for human health and the environment',
  shortDescription: getShortDescription(
    'Made with chemicals safer for human health and the environment'
  ),
  category: 'T-Shirts',
  images: toImagesObject(['/products/p11-1.jpg', '/products/p11-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 9,
  variants: generateVariants(
    'nike-mens-slim-fit-long-sleeve-t-shirt',
    ['Red', 'Blue', 'Black', 'White'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    21.8,
    11
  ),
},
{
  name: 'Jerzees Long-Sleeve Heavyweight Blend T-Shirt',
  slug: 'jerzees-long-sleeve-heavyweight-blend-t-shirt',
  description:
    'Made with sustainably sourced USA grown cotton; Shoulder-to-shoulder tape; double-needle coverstitched front neck; Set-in sleeves; Rib cuffs with concealed seams; Seamless body for a wide printing area',
  shortDescription: getShortDescription(
    'Made with sustainably sourced USA grown cotton; Shoulder-to-shoulder tape...'
  ),
  category: 'T-Shirts',
  images: toImagesObject([
    '/products/p12-1.jpg',
    '/products/p12-2.jpg',
    '/products/p12-3.jpg',
    '/products/p12-4.jpg',
  ]),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 29,
  variants: generateVariants(
    'jerzees-long-sleeve-heavyweight-blend-t-shirt',
    ['Navy', 'Charcoal', 'Forest Green'],
    ['S', 'M', 'L', 'XL'],
    23.78,
    12
  ),
},
{
  name: "Jerzees Men's Long-Sleeve T-Shirt",
  slug: 'jerzees-mens-long-sleeve-t-shirt',
  description:
    'The Jerzees long sleeve t-shirt is made with dri-power technology that wicks away moisture to keep you cool and dry throughout your day. We also included a rib collar and cuffs for added durability, and a lay-flat collar for comfort.',
  shortDescription: getShortDescription(
    'The Jerzees long sleeve t-shirt is made with dri-power technology that wicks away moisture...'
  ),
  category: 'T-Shirts',
  images: toImagesObject(['/products/p13-1.jpg', '/products/p13-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 55,
  variants: generateVariants(
    'jerzees-mens-long-sleeve-t-shirt',
    ['Black', 'White', 'Heather Grey'],
    ['S', 'M', 'L', 'XL', '2XL'],
    13.86,
    13
  ),
},
{
  name: 'Decrum Mens Plain Long Sleeve T-Shirt - Comfortable Soft Fashion V Neck Full Sleeves Jersey Shirts',
  slug: 'decrum-mens-plain-long-sleeve-t-shirt',
  description:
    'Elevate your outfit with this soft long sleeve t shirt men. This full sleeves tee is the ultimate upgrade from your regular cotton t-shirt.',
  shortDescription: getShortDescription(
    'Elevate your outfit with this soft long sleeve t shirt men.'
  ),
  category: 'T-Shirts',
  images: toImagesObject(['/products/p14-1.jpg', '/products/p14-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 54,
  variants: generateVariants(
    'decrum-mens-plain-long-sleeve-t-shirt',
    ['Dark Grey', 'Burgundy', 'Olive'],
    ['S', 'M', 'L', 'XL'],
    26.95,
    14
  ),
},
{
  name: "Muscle Cmdr Men's Slim Fit Henley Shirt Long&Short Business Sleeve Casual 3 Metal Buton Placket Casual Stylish T-Shirt",
  slug: 'muscle-cmdr-mens-slim-fit-henley-shirt',
  description:
    "Slim Fit Design:Men's Muscle Slim Fit Button Henley Shirts are designed to fit snugly against your body, accentuating your muscles and creating a sleek silhouette that's perfect for any occasion.",
  shortDescription: getShortDescription(
    "Slim Fit Design:Men's Muscle Slim Fit Button Henley Shirts are designed to fit snugly against your body."
  ),
  category: 'T-Shirts',
  images: toImagesObject(['/products/p15-1.jpg', '/products/p15-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 54,
  variants: generateVariants(
    'muscle-cmdr-mens-slim-fit-henley-shirt',
    ['White', 'Black', 'Navy'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    29.99,
    15
  ),
},
{
  name: 'Hanes Mens Long Sleeve Beefy Henley Shirt',
  slug: 'hanes-mens-long-sleeve-beefy-henley-shirt',
  description:
    'Heavyweight cotton (Heathers are 60% cotton/40% polyester; Pebblestone is 75% cotton/25% polyester)',
  shortDescription: getShortDescription(
    'Heavyweight cotton (Heathers are 60% cotton/40% polyester...'
  ),
  category: 'T-Shirts',
  images: toImagesObject(['/products/p16-1.jpg', '/products/p16-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 56,
  variants: generateVariants(
    'hanes-mens-long-sleeve-beefy-henley-shirt',
    ['Oxford Grey', 'Wine', 'Navy'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    25.3,
    16
  ),
},
// ========== JEANS ==========
{
  name: 'Silver Jeans Co. Mens Jace Slim Fit Bootcut Jeans',
  slug: 'silver-jeans-co-mens-jace-slim-fit-bootcut-jeans',
  description:
    'Silver Jeans Co. Jace Slim Fit Bootcut Jeans - Consider Jace a modern cowboy jean. It sits below the waist and features a slim fit through the hip and thigh. Finished with an 18” bootcut leg opening that complements the slimmer silhouette while still fitting over boots',
  shortDescription: getShortDescription(
    'Silver Jeans Co. Jace Slim Fit Bootcut Jeans - Consider Jace a modern cowboy jean.'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p21-1.jpg', '/products/p21-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 21,
  variants: generateVariants(
    'silver-jeans-co-mens-jace-slim-fit-bootcut-jeans',
    ['Blue', 'Dark Wash', 'Black'],
    ['30', '32', '34', '36', '38'],
    95.34,
    54
  ),
},
{
  name: "Levi's mens 505 Regular Fit Jeans (Also Available in Big & Tall)",
  slug: 'levis-mens-505-regular-fit-jeans',
  description:
    'A veritable classic, this 505 is made to have a comfortable look and style.',
  shortDescription: getShortDescription(
    'A veritable classic, this 505 is made to have a comfortable look and style.'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p22-1.jpg', '/products/p22-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 54,
  variants: generateVariants(
    'levis-mens-505-regular-fit-jeans',
    ['Stonewash', 'Indigo', 'Black'],
    ['30', '32', '34', '36', '38', '40'],
    59.99,
    22
  ),
},
{
  name: 'Essentials Mens Straight-Fit Stretch Jean',
  slug: 'essentials-mens-straight-fit-stretch-jean',
  description:
    'These classic 5-pocket straight-fit jeans are crafted with a bit of stretch for additional comfort and to help maintain their shape',
  shortDescription: getShortDescription(
    'These classic 5-pocket straight-fit jeans are crafted with a bit of stretch for additional comfort.'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p23-1.jpg', '/products/p23-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 54,
  variants: generateVariants(
    'essentials-mens-straight-fit-stretch-jean',
    ['Dark Blue', 'Grey', 'Khaki'],
    ['28', '30', '32', '34', '36', '38'],
    38.9,
    23
  ),
},
{
  name: "Buffalo David Bitton Mens Men's Driven Relaxed Denim JeansJeans",
  slug: 'buffalo-david-bitton-mens-driven-relaxed-denim-jeans',
  description:
    'Stretch recycled denim jeans in an authentic and sanded wash blue. Features a comfortable low-rise waist with a relaxed fit at the leg. The distressed look gives these jeans an effortlessly worn-in feel.',
  shortDescription: getShortDescription(
    'Stretch recycled denim jeans in an authentic and sanded wash blue.'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p24-1.jpg', '/products/p24-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 53,
  variants: generateVariants(
    'buffalo-david-bitton-mens-driven-relaxed-denim-jeans',
    ['Light Blue', 'Medium Blue', 'Black'],
    ['30', '32', '34', '36', '38'],
    69.99,
    24
  ),
},
{
  name: 'Dickies Mens Relaxed Fit Carpenter Jean',
  slug: 'dickies-mens-relaxed-fit-carpenter-jean',
  description:
    'Relaxed work jean with traditional carpenter-style pockets and logo patch at back pockets',
  shortDescription: getShortDescription(
    'Relaxed work jean with traditional carpenter-style pockets and logo patch at back pockets'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p25-1.jpg', '/products/p25-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 48,
  variants: generateVariants(
    'dickies-mens-relaxed-fit-carpenter-jean',
    ['Dark Navy', 'Brown', 'Black'],
    ['32', '34', '36', '38', '40'],
    95.34,
    25
  ),
},
{
  name: 'Wrangler mens Premium Performance Cowboy Cut Slim Fit Jean',
  slug: 'wrangler-mens-premium-performance-cowboy-cut-slim-fit-jean',
  description:
    'Designed with a functional fit in mind, these jeans are made to stack over your favorite pair of boots. Constructed with a slim fit in the waist, seat, and thigh, this jean is made for both function and comfort for long days in the saddle.',
  shortDescription: getShortDescription(
    'Designed with a functional fit in mind, these jeans are made to stack over your favorite pair of boots.'
  ),
  category: 'Jeans',
  images: toImagesObject(['/products/p26-1.jpg', '/products/p26-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: generateVariants(
    'wrangler-mens-premium-performance-cowboy-cut-slim-fit-jean',
    ['Rigid Indigo', 'Dark Stone', 'Black'],
    ['30', '32', '34', '36', '38', '40'],
    81.78,
    26
  ),
},

  // ========== WRIST WATCHES ==========
{
  name: "Seiko Men's Analogue Watch with Black Dial",
  slug: 'seiko-mens-analogue-watch-black-dial',
  description:
    'Casing: Case made of stainless steel Case shape: round Case colour: silver Glass: Hardlex Clasp type: Fold over clasp with safety',
  shortDescription: getShortDescription(
    'Casing: Case made of stainless steel Case shape: round Case colour: silver'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p31-1.jpg', '/products/p31-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: [
    {
      sku: 'seiko-black-dial-silver-strap',
      color: 'Black Dial / Silver Strap',
      size: '',
      price: 530.0,
      stock: 31,
      image: '',
    },
    {
      sku: 'seiko-blue-dial-brown-leather',
      color: 'Blue Dial / Brown Leather',
      size: '',
      price: 530.0,
      stock: 31,
      image: '',
    },
    {
      sku: 'seiko-white-dial-gold',
      color: 'White Dial / Gold',
      size: '',
      price: 530.0,
      stock: 31,
      image: '',
    },
  ],
},
{
  name: 'SEIKO 5 Sport SRPJ83 Beige Dial Nylon Automatic Watch, Beige, Automatic Watch',
  slug: 'seiko-5-sport-srpj83-beige-dial-nylon-automatic-watch',
  description:
    'Seiko 5 Sports Collection Inspired by vintage field/aviator style: Automatic with manual winding capability',
  shortDescription: getShortDescription(
    'Seiko 5 Sports Collection Inspired by vintage field/aviator style.'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p32-1.jpg', '/products/p32-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 48,
  variants: [
    {
      sku: 'seiko-beige-nylon',
      color: 'Beige Nylon',
      size: '',
      price: 375.83,
      stock: 32,
      image: '',
    },
    {
      sku: 'seiko-olive-green',
      color: 'Olive Green',
      size: '',
      price: 375.83,
      stock: 32,
      image: '',
    },
    {
      sku: 'seiko-black',
      color: 'Black',
      size: '',
      price: 375.83,
      stock: 32,
      image: '',
    },
  ],
},
{
  name: "Casio Men's Heavy Duty Analog Quartz Stainless Steel Strap, Silver, 42 Casual Watch",
  slug: 'casio-mens-heavy-duty-analog-quartz-stainless-steel-strap',
  description:
    'The Casio range is growing with this model MWA-100H-1AVEF. Sporting a stainless steel case with a brushed finish, it will easily withstand all the shocks of everyday life.',
  shortDescription: getShortDescription(
    'The Casio range is growing with this model MWA-100H-1AVEF.'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p33-1.jpg', '/products/p33-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: [
    {
      sku: 'casio-silver',
      color: 'Silver',
      size: '',
      price: 60.78,
      stock: 33,
      image: '',
    },
    {
      sku: 'casio-black',
      color: 'Black',
      size: '',
      price: 60.78,
      stock: 33,
      image: '',
    },
    {
      sku: 'casio-gold',
      color: 'Gold',
      size: '',
      price: 60.78,
      stock: 33,
      image: '',
    },
  ],
},
{
  name: 'Casio Classic Silver-Tone Stainless Steel Band Date Indicator Watch',
  slug: 'casio-classic-silver-tone-stainless-steel-band-date-indicator-watch',
  description:
    'The new MTPVD01D-7EV is a classic 50 meter water resistant stainless steel watch now updated with a white dial. This elegant 3 hand, date display timepiece is perfect for any setting.',
  shortDescription: getShortDescription(
    'The new MTPVD01D-7EV is a classic 50 meter water resistant stainless steel watch now updated with a white dial.'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p34-1.jpg', '/products/p34-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: [
    {
      sku: 'casio-white-dial-silver-band',
      color: 'White Dial / Silver Band',
      size: '',
      price: 34.22,
      stock: 34,
      image: '',
    },
    {
      sku: 'casio-black-dial-black-band',
      color: 'Black Dial / Black Band',
      size: '',
      price: 34.22,
      stock: 34,
      image: '',
    },
    {
      sku: 'casio-blue-dial-silver',
      color: 'Blue Dial / Silver',
      size: '',
      price: 34.22,
      stock: 34,
      image: '',
    },
  ],
},
{
  name: "Fossil Men's Grant Stainless Steel Quartz Chronograph Watch",
  slug: 'fossil-mens-grant-stainless-steel-quartz-chronograph-watch',
  description:
    'Chronograph watch featuring silver- and blue-tone case, blue sunray dial, and silver-tone Roman numeral indices',
  shortDescription: getShortDescription(
    'Chronograph watch featuring silver- and blue-tone case, blue sunray dial.'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p35-1.jpg', '/products/p35-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 48,
  variants: [
    {
      sku: 'fossil-blue-dial-silver',
      color: 'Blue Dial / Silver',
      size: '',
      price: 171.22,
      stock: 35,
      image: '',
    },
    {
      sku: 'fossil-brown-leather',
      color: 'Brown Leather',
      size: '',
      price: 171.22,
      stock: 35,
      image: '',
    },
    {
      sku: 'fossil-black-dial-black-leather',
      color: 'Black Dial / Black Leather',
      size: '',
      price: 171.22,
      stock: 35,
      image: '',
    },
  ],
},
{
  name: "Fossil Men's Machine Stainless Steel Quartz Watch",
  slug: 'fossil-mens-machine-stainless-steel-quartz-watch',
  description:
    'In masculine black-on-black, our industrial-inspired Machine watch will add a fresh, modern touch to your casual look. This Machine watch also features a three hand movement on a stainless steel bracelet.',
  shortDescription: getShortDescription(
    'In masculine black-on-black, our industrial-inspired Machine watch will add a fresh, modern touch.'
  ),
  category: 'Wrist Watches',
  images: toImagesObject(['/products/p36-1.jpg', '/products/p36-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 49,
  variants: [
    {
      sku: 'fossil-black',
      color: 'Black',
      size: '',
      price: 158.21,
      stock: 36,
      image: '',
    },
    {
      sku: 'fossil-silver',
      color: 'Silver',
      size: '',
      price: 158.21,
      stock: 36,
      image: '',
    },
    {
      sku: 'fossil-gunmetal',
      color: 'Gunmetal',
      size: '',
      price: 158.21,
      stock: 36,
      image: '',
    },
  ],
},

// ========== SHOES ==========
{
  name: 'adidas Mens Grand Court 2.0 Training Shoes',
  slug: 'adidas-mens-grand-court-2-0-training-shoes',
  description:
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning topped with soft, breathable mesh',
  shortDescription: getShortDescription(
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning.'
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p41-1.jpg', '/products/p41-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: generateVariants(
    'adidas-mens-grand-court-2-0-training-shoes',
    ['White/Black', 'Grey/Red', 'Black/White'],
    ['7', '8', '9', '10', '11', '12'],
    81.99,
    41
  ),
},
{
  name: "ziitop Men's Running Walking Shoes Fashion Sneakers Mesh Dress Shoes Business Oxfords Shoes Lightweight Casual Breathable Work Formal Shoes",
  slug: 'ziitop-mens-running-walking-shoes',
  description:
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning topped with soft, breathable mesh',
  shortDescription: getShortDescription(
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning.'
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p42-1.jpg', '/products/p42-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 50,
  variants: generateVariants(
    'ziitop-mens-running-walking-shoes',
    ['Black', 'Brown', 'Navy'],
    ['6', '7', '8', '9', '10', '11', '12'],
    39.97,
    42
  ),
},
{
  name: 'Skechers mens Summits High Range Hands Free Slip-in Shoes Work shoe',
  slug: 'skechers-mens-summits-high-range-hands-free-slip-in-shoes',
  description:
    'Step into easy-wearing comfort with Skechers Hands Free Slip-ins™: Summits - High Range. Along with our Exclusive Heel Pillow™ holds your foot securely in place, this vegan style features a unique pop-up Skechers Slip-ins™ molded heel panel, a mesh upper with fixed laces',
  shortDescription: getShortDescription(
    'Step into easy-wearing comfort with Skechers Hands Free Slip-ins™: Summits - High Range.'
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p43-1.jpg', '/products/p43-2.jpg']),
  tags: [],
  featured: false,
  status: getStatus(true),
  totalSold: 72,
  variants: generateVariants(
    'skechers-mens-summits-high-range-hands-free-slip-in-shoes',
    ['Charcoal', 'Black', 'Blue'],
    ['7', '8', '9', '10', '11', '12', '13'],
    99.99,
    43
  ),
},
{
  name: 'DLWKIPV Mens Running Shoes Tennis Cross Training Sneakers Fashion Non Slip Outdoor Walking Jogging Shoes Mesh Light Flexible Comfortable Breathable Shoes',
  slug: 'dlwkipv-mens-running-shoes',
  description:
    'Design: Mesh vamp, ventilation. Sole anti-slip groove design, shock absorption and anti-slip. The inside of the shoe is wide and soft, bringing you a good comfortable experience',
  shortDescription: getShortDescription(
    'Design: Mesh vamp, ventilation. Sole anti-slip groove design, shock absorption and anti-slip.'
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p44-1.jpg', '/products/p44-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 72,
  variants: generateVariants(
    'dlwkipv-mens-running-shoes',
    ['Grey/Orange', 'Black/Red', 'Blue/White'],
    ['7', '8', '9', '10', '11', '12'],
    36.99,
    44
  ),
},
{
  name: "ASICS Men's GT-2000 13 Running Shoes",
  slug: 'asics-mens-gt-2000-13-running-shoes',
  description:
    "At least 50% of the shoe's main upper material is made with recycled content to reduce waste and carbon emissions",
  shortDescription: getShortDescription(
    "At least 50% of the shoe's main upper material is made with recycled content to reduce waste."
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p45-1.jpg', '/products/p45-2.jpg']),
  tags: [],
  featured: true,
  status: getStatus(true),
  totalSold: 64,
  variants: generateVariants(
    'asics-mens-gt-2000-13-running-shoes',
    ['Black/White', 'Blue/Orange', 'Grey/Red'],
    ['7', '8', '9', '10', '11', '12', '13'],
    179.95,
    45
  ),
},
{
  name: "Mens Wearbreeze Shoes, Urban - Ultra Comfortable Shoes, Breeze Shoes for Men, Men's Mesh Dress Sneakers Business Shoes",
  slug: 'mens-wearbreeze-shoes',
  description:
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning topped with soft, breathable mesh',
  shortDescription: getShortDescription(
    'Cloudfoam Comfort sockliner is ultra-soft and plush, with two layers of cushioning.'
  ),
  category: 'Shoes',
  images: toImagesObject(['/products/p46-1.jpg', '/products/p46-2.jpg']),
  tags: ['todays-deal'],
  featured: false,
  status: getStatus(true),
  totalSold: 48,
  variants: generateVariants(
    'mens-wearbreeze-shoes',
    ['Brown', 'Black', 'Tan'],
    ['7', '8', '9', '10', '11', '12'],
    32.99,
    46
  ),
},
];

export default products;