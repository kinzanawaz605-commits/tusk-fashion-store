/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const PRODUCTS: Product[] = [
  // --- BRIDAL COLLECTION ---
  {
    id: 'bridal-1',
    title: 'Gulbahar Hand-Embroidered Lehenga',
    category: 'Bridal',
    price: 145000,
    image: 'https://i.pinimg.com/736x/5e/d9/e7/5ed9e7c69a59dd2261410c3c7ee74376.jpg',
    description: 'A timeless royal red ensemble heavily adorned with intricate antique gold zardozi, dabka, and nakshi work. Featuring handworked flora motifs on pure raw silk paired with a sheer organza dupatta with gold laced margins.',
    material: 'Pure Raw Silk with Sheer Organza Net Dupatta',
    care: 'Dry clean only. Wrap in pristine white muslin cloth. Store in a moisture-free chest away from direct light.',
    artisanStory: 'Crafted over 380 hours of meticulous hand-embroidery by generational masters in our Lahore couture house.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'bridal-2',
    title: 'Shehnai Royal Crimson Farshi Lehenga',
    category: 'Bridal',
    price: 165000,
    image: 'https://i.pinimg.com/736x/f9/e8/56/f9e85621b95b62055084dffc88e0a21b.jpg',
    description: 'A striking traditional Farshi lehenga in deep crimson. Features full silver and gold tilla work with miniature gemstone embellishments along the sleeves and borders. Complemented by a tissue fabric underlayer.',
    material: 'Premium Jamawar Silk, Fine Velvet Accents, and Gilded Tissue',
    care: 'Dry clean only. Professional steam press only. Do not apply perfume directly to metallic embroidery.',
    artisanStory: 'Our senior master tailors crafted this silhouette utilizing techniques inspired by Mughalai royal court uniforms.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'bridal-3',
    title: 'Zari Al-Noor Antique Gold Lehenga Set',
    category: 'Bridal',
    price: 180000,
    image: 'https://i.pinimg.com/736x/c2/d1/f6/c2d1f68b49f99202329b3052c3b484b3.jpg',
    description: 'An ethereal ivory and gold masterpiece. This lehenga is fully encrusted with authentic mirror-work, pearl detailing, and gold threadwork on a net canvas, presenting an unparalleled shimmer effect.',
    material: 'Fine Italian Net with Premium Crepe Silk Lining',
    care: 'Dry clean only. Store flat rather than hanging to maintain the delicate stretch of the handworked mesh.',
    artisanStory: 'Four master artisans worked simultaneously to hand-thread over twelve thousand natural freshwater seed pearls into this gown.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'bridal-4',
    title: 'Dara-e-Noor Dusty Rose Bridal Pishwas',
    category: 'Bridal',
    price: 150000,
    image: 'https://i.pinimg.com/736x/57/2b/fa/572bfa480166616e5b1f71aa3b53d37a.jpg',
    description: 'A romantic dusty rose bridal pishwas falling in 24 custom kalis of pure silk net. Features exquisite silver gota-patti and resham handcrafting, coupled with a heavily worked banarsi borders.',
    material: 'Pure Handloomed Silk Net with Banarsi Jamawar Borders',
    care: 'Dry clean only. Air occasionally in shadow. Wrap delicate silver gota in acid-free tissue paper to prevent oxidation.',
    artisanStory: 'Designed as a tribute to classic Multani courts, reflecting heritage architectural motifs in the border geometry.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'bridal-5',
    title: 'Feroze Mahal Imperial Embroidered Gown',
    category: 'Bridal',
    price: 195000,
    image: 'https://i.pinimg.com/736x/a5/be/61/a5be61e08011e243b23a19272b53ecf0.jpg',
    description: 'An outstanding regal turquoise and bronze bridal gown. Features thick raised floral patterns handwoven using authentic copper-gold metallic threads, complete with matching velvet choli overlays.',
    material: 'Crushed Silk Chiffon, Rich Cotton Velvet, and Metal Brocade',
    care: 'Professional dry clean only. Avoid moisture. Store in dry closets with lavender or cedar protections.',
    artisanStory: 'Hand-sewn over 450 hours, this bridal attire blends Persian court aesthetics with modern modesty guidelines.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'bridal-6',
    title: 'Dilkash Pearl-Encrusted Peplum & Lehenga',
    category: 'Bridal',
    price: 135000,
    image: 'https://i.pinimg.com/webp/1200x/7c/5f/6c/7c5f6ccfc8029f0303f825945a8b66ee.webp',
    description: 'A modern pastel pink luxury bridal outfit featuring a short, heavily embellished peplum kurti paired with an incredibly voluminous tiered silk lehenga, shimmering with beadwork.',
    material: 'Pure Silk Organza and Premium Satin Lining',
    care: 'Dry clean only. Hang on padded hangers only. Protect from excessive friction against jewelry.',
    artisanStory: 'Inspired by Lahore’s Shalimar Gardens in spring, detailed with pastel silk thread wildflowers and gold leaf beads.',
    sizes: ['S', 'M', 'L', 'XL']
  },

  // --- SHERWANI COLLECTION ---
  {
    id: 'sherwani-1',
    title: 'Imperial Ivory Jamawar Sherwani',
    category: 'Sherwani',
    price: 65000,
    image: 'https://i.pinimg.com/1200x/5c/d4/52/5cd452e82bbc5834c93ef87a9c8d9a1c.jpg',
    description: 'A stately sherwani in classic ivory jamawar. Embellished with subtle gold tilla along the collar, sleeves, and pockets. Finished with hand-wrapped royal gold buttons.',
    material: 'Premium Handloomed Jamawar Silk',
    care: 'Dry clean only. Store on wide wooden hangers. Keep inside a breathable garment storage bag.',
    artisanStory: 'Tailored using traditional British-Indian drape methods to ensure an upright, sharp, and royal look.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'sherwani-2',
    title: 'Vazir Khaddar Royal Gold Sherwani',
    category: 'Sherwani',
    price: 75000,
    image: 'https://i.pinimg.com/webp/1200x/ad/04/9c/ad049c3eb96dfefe585f296277495aed.webp',
    description: 'An majestic sherwani crafted from handspun gold-threaded khaddar. Boasts deep copper-colored tilla work along the neckline, capturing absolute rustic brilliance.',
    material: 'Handspun Khaddar Silk-Cotton Blend',
    care: 'Dry clean only. Avoid iron contact directly on handwoven embroidery; steam carefully.',
    artisanStory: 'The base fabric is sourced from generational handloom communities in Kamalia, spun specifically for TUSK.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'sherwani-3',
    title: 'Shah Jahan Midnight Onyx Sherwani',
    category: 'Sherwani',
    price: 58000,
    image: 'https://i.pinimg.com/736x/c9/bc/26/c9bc26343fbdaf552be43e80b8f7b6e1.jpg',
    description: 'A striking midnight black velvet sherwani, showcasing delicate jet-black micro-beads and charcoal silver metal embroidery. Sophisticated, minimalist, and royal.',
    material: 'Ultra-Fine Micro Velvet with Silk Satin Facing',
    care: 'Dry clean only. Brush with a soft fabric brush to maintain velvet pile. Never press flat with iron.',
    artisanStory: 'Each onyx glass bead is sewn individually to form subtle geometric arabesques along the shoulder line.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'sherwani-4',
    title: 'Aurelian Brocade Wedding Sherwani',
    category: 'Sherwani',
    price: 85000,
    image: 'https://i.pinimg.com/1200x/31/1b/0e/311b0ecaec9427f698146930b648cb3f.jpg',
    description: 'An extravagant wedding sherwani adorned with high-relief gold zardozi. Designed for grooms seeking ultimate luxury, complete with royal brass crest buttons.',
    material: 'Premium Brocade Silk with Golden Thread Accents',
    care: 'Dry clean only. Store in dry chests. Avoid folding to prevent creasing the metallic weave.',
    artisanStory: 'Designed by our creative head as an modern heirloom piece, perfect to pass down generations.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'sherwani-5',
    title: 'Durbar Sandalwood Hand-Loomed Sherwani',
    category: 'Sherwani',
    price: 72000,
    image: 'https://i.pinimg.com/1200x/4b/e7/c0/4be7c0843d537d66e54801f31bccbc11.jpg',
    description: 'A handsome, understated sherwani in warm sandalwood beige. Showcases fine tone-on-tone silk embroidery and matching fabric-covered custom buttons.',
    material: 'Pure Handspun Silk Raw Raw Silk',
    care: 'Dry clean only. Dry in shade only. Use padded hangers to protect structured shoulder pads.',
    artisanStory: 'Embroidered with classic "Sufi" stitch patterns by our artisan guilds in rural Bahawalpur.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'sherwani-6',
    title: 'Peshawari Gilded Crest Sherwani',
    category: 'Sherwani',
    price: 69000,
    image: 'https://i.pinimg.com/736x/c6/1a/ad/c61aad7010147ce1b5520819f4385ddf.jpg',
    description: 'A dark forest green sherwani with traditional Peshawari cutwork around the cuffs and neckband. Featuring customized hand-etched brass buttons representing historical Mughal crests.',
    material: 'Premium Textured Raw Silk with Cotton Satin Inner Lining',
    care: 'Dry clean only. Keep buttons protected by wrapping with foil during long storage periods.',
    artisanStory: 'The Peshawari motifs represent vintage wooden carvings from the old city mansions of Peshawar.',
    sizes: ['S', 'M', 'L', 'XL']
  },

  // --- COUPLES COLLECTION ---
  {
    id: 'couples-1',
    title: 'Shehnaai Jugalbandi Pastel Couple Set',
    category: 'Couples',
    price: 95000,
    image: 'https://i.pinimg.com/webp/736x/b9/b5/3e/b9b53ebd7e9c8f1f58c6893f7e22fbdf.webp',
    description: 'Perfectly matched pastel lavender-cream couple attire. The set includes a light gold embroidered raw silk sherwani for him, and a matching hand-worked silk pishwas with mint borders for her.',
    material: 'Pure Raw Silk and Sheer Organza Mesh',
    care: 'Dry clean only. Clean metallic embroideries gently. Store both garments together in dry storage.',
    artisanStory: 'Designed collaboratively to create a balanced color story for modern Nikah and engagement ceremonies.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-2',
    title: 'Darbar-e-Khas Emerald Velvet Couple Set',
    category: 'Couples',
    price: 110000,
    image: 'https://i.pinimg.com/736x/56/88/de/5688de3afe6926fb14974008e1bdb421.jpg',
    description: 'A royal emerald couple set in premium velvet. Features a heavily decorated velvet waistcoat and clean silk sherwani for him, paired with a gorgeous velvet-bordered silk lehenga choli for her.',
    material: 'Ultra-Luxury Micro Velvet and Pure Silk Satin',
    care: 'Dry clean only. Steam with extreme care. Keep velvet clean of dust particles.',
    artisanStory: 'Crafted over three months, featuring intricate "Kora" threadwork representing Mughal miniature art.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-3',
    title: 'Imperial Zari Silk Couple Ensemble',
    category: 'Couples',
    price: 105000,
    image: 'https://i.pinimg.com/736x/c6/1a/ad/c61aad7010147ce1b5520819f4385ddf.jpg',
    description: 'A matching champagne-gold set. For him: a sleek tilla-worked sherwani. For her: a matching ankle-length shirt and jamawar straight pants with matching dupatta borders.',
    material: 'Premium Banarsi Silk and Textured Jamawar',
    care: 'Dry clean only. Avoid moisture. Pack with cedar blocks to preserve fresh silk scent.',
    artisanStory: 'Features beautiful antique copper "Tilla" wire-work woven on specialized traditional looms in Faisalabad.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-4',
    title: 'Bagh-e-Noor Sage Green Handwoven Couple Set',
    category: 'Couples',
    price: 125000,
    image: 'https://i.pinimg.com/736x/a1/59/0a/a1590a7f1f9a4b147ba33ab351fcb5f8.jpg',
    description: 'A breath of fresh air in sage green. This couple set contains a matching silk linen kurta pajama with fine self-embroidery for him, and a fully tilla-embroidered sage green lehenga for her.',
    material: 'Linen-Silk Blend and Pure Tissue Silk Dupatta',
    care: 'Dry clean only. Iron inside out to protect threadwork.',
    artisanStory: 'Hand-dyed in customized organic herbal vats to achieve the unique muted shade of pale sage green.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-5',
    title: 'Shalimar Ivory Banarsi Matching Couple Luxury',
    category: 'Couples',
    price: 115000,
    image: 'https://i.pinimg.com/webp/1200x/78/f5/1a/78f51a5f9dec94d1c6c5e1c574684296.webp',
    description: 'Timeless ivory and gold duo. A pure Banarsi gold-motif sherwani for him and a stunning Mughal court-style pishwas with traditional gota borders for her.',
    material: 'Handloomed Banarsi Silk, Tissue Gold Dupatta, and Raw Silk',
    care: 'Dry clean only. Avoid light exposure during long storage to prevent golden thread dullness.',
    artisanStory: 'The weaving pattern matches the original imperial Mughal garden blueprints, with stylized floral symmetry.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-6',
    title: 'Sultanate Royal Peach Brocade Couple Suit',
    category: 'Couples',
    price: 130000,
    image: 'https://i.pinimg.com/webp/1200x/96/a0/ac/96a0ac7e4076ce2caba8d30fc93caf1a.webp',
    description: 'An exquisite soft peach couple suit. For him: a textured brocade jacket with silk pants. For her: a matching heavy tilla work floor-length gown with handloomed organza dupatta.',
    material: 'Premium Silk Brocade and Soft Georgette Lining',
    care: 'Dry clean only. Hang flat. Handle the delicate beaded fringes on the sleeves with utmost care.',
    artisanStory: 'Crafted as a custom capsule by our head designer, emphasizing high contrast pastel and gold balance.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'couples-7',
    title: 'Zamzama Gilded Bronze Premium Couple Jori',
    category: 'Couples',
    price: 99000,
    image: 'https://i.pinimg.com/webp/1200x/62/21/38/62213830e5feead437ff98b6678f70b9.webp',
    description: 'A deep bronze matching set. Features a heavily structured embroidered waistcoat over high-grade raw silk kurta for him, matched perfectly with an embellished raw silk gharara set for her.',
    material: 'High-Grade Raw Silk and Antique Bronze Brocade',
    care: 'Dry clean only. Wrap in acid-free paper chests.',
    artisanStory: 'Designed around the antique metalwork of historical Lahore fort gates, showcasing geometric lattices.',
    sizes: ['S', 'M', 'L', 'XL']
  },

  // --- SHALWAR KAMEEZ COLLECTION ---
  {
    id: 'shalwar-1',
    title: 'Dilruba Soft Pink Silk Shalwar Kameez',
    category: 'Shalwar Kameez',
    price: 18500,
    image: 'https://i.pinimg.com/webp/736x/43/fd/65/43fd6553d60a848c7bd7a41d2e8a6e55.webp',
    description: 'A breezy soft pink silk kameez detailed with white resham embroidery along the high collar, hemline, and sleeves. Paired with a relaxed traditional patiala shalwar.',
    material: 'Pure Chinese Silk and Cotton Satin Lining',
    care: 'Dry clean recommended. Gentle hand wash in cold water using baby shampoo is optional.',
    artisanStory: 'Features delicate hand-done shadow work embroidery, completed in the rural cottage industries of Multan.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'shalwar-2',
    title: 'Heer Pale Mint Organza Trouser Suit',
    category: 'Shalwar Kameez',
    price: 22000,
    image: 'https://i.pinimg.com/webp/1200x/71/2b/00/712b0004aa00123cea7c18131ac116c1.webp',
    description: 'A luxury mint green trousers suit. The organza kameez is lined with pure silk, sporting intricate floral tilla embroidery on the neckline, coupled with chic straight-cut cigarette pants.',
    material: 'Pure Organza Silk with Crepe Lining',
    care: 'Dry clean only. Steam iron gently inside out. Store flat.',
    artisanStory: 'Designed with a contemporary Pakistani modest silhouette, highlighting sleek straight cuts and high comfort.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'shalwar-3',
    title: 'Nilofer Powder Blue Embroidered Kameez',
    category: 'Shalwar Kameez',
    price: 19000,
    image: 'https://i.pinimg.com/736x/6f/59/6a/6f596a94d1ad94a8d7b9c068b1e098a5.jpg',
    description: 'Powder blue modest luxury. Embellished with white thread floral trails down the sides and a beautiful lace-trimmed sheer organza border, paired with an elegant tulip shalwar.',
    material: 'Premium Karandi Cotton-Silk Blend',
    care: 'Dry clean only. Direct iron with a protective cotton fabric layer on top.',
    artisanStory: 'The floral trail mimics the vines found in the antique fresco paintings of Wazir Khan Mosque.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'shalwar-4',
    title: 'Shahnaz Ochre Hand-Worked Cotton Silk Suit',
    category: 'Shalwar Kameez',
    price: 24500,
    image: 'https://i.pinimg.com/736x/8e/55/f3/8e55f39d5ac2a33899db9f33a86b0284.jpg',
    description: 'A deep ochre yellow suit beautifully detailed with fine silver tilla work, sequins, and mirror work. Comes with a matching gold-woven organza dupatta and traditional raw silk trousers.',
    material: 'Premium Cotton Silk Blend and Soft Net Dupatta',
    care: 'Dry clean only. Protect mirror-work from heavy impacts. Do not wring.',
    artisanStory: 'Lovingly stitched by our female artisan collective in Bahawalpur, preserving indigenous mirror-insertion styles.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'shalwar-5',
    title: 'Zenat Crimson Karandi Luxury Kameez Set',
    category: 'Shalwar Kameez',
    price: 21000,
    image: 'https://i.pinimg.com/736x/54/28/18/54281829f2e345b752996ab1e9239123.jpg',
    description: 'A classic bright crimson kameez on premium winter-grade Karandi fabric. Fully embroidered with matching crimson silk thread and highlighted with micro-beads along the collar.',
    material: 'Premium Heavy-Weave Karandi Cotton',
    care: 'Dry clean or gentle machine wash on wool setting. Wash dark colors separately.',
    artisanStory: 'The heavy Karandi fabric is handwoven in the historical northern valleys of Swat specifically for our autumn line.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'shalwar-6',
    title: 'Rumi Ivory Cotton Satin Floral Embroidered Suit',
    category: 'Shalwar Kameez',
    price: 26000,
    image: 'https://i.pinimg.com/1200x/09/19/da/0919da3192727c42d8b4d13298b0b241.jpg',
    description: 'A magnificent ivory and beige cotton satin ensemble. Features beautiful floral embroidery on the sleeve hems and high neck, styled elegantly with soft cotton net matching dupatta.',
    material: 'Ultra-Soft Cotton Satin and Silk Net Dupatta',
    care: 'Dry clean only. Do not bleach. Store with lavender sachets.',
    artisanStory: 'A masterpiece of classic "Agha Noor" minimalism, utilizing negative space and fine monochrome threadwork.',
    sizes: ['S', 'M', 'L', 'XL']
  },

  // --- KURTA COLLECTION ---
  {
    id: 'kurta-1',
    title: 'Amber Tilla-Worked Linen Kurta',
    category: 'Kurta',
    price: 12500,
    image: 'https://i.pinimg.com/736x/39/f2/a0/39f2a0ab66ac4c243edd68d4a1f4dc5a.jpg',
    description: 'A simple yet royal mustard-amber linen kurta featuring heavy gold tilla wirework detailing along the round neck collar and cuffs. Ideal for festive casual wear.',
    material: 'Pure Belgian Linen-Silk Mix',
    care: 'Dry clean recommended. Iron on medium setting inside out.',
    artisanStory: 'Tailored for everyday luxury, ensuring ultimate breathable comfort combined with royal status detailing.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'kurta-2',
    title: 'Mehtab Lemon Silk Hand-Embellished Kurta',
    category: 'Kurta',
    price: 14000,
    image: 'https://i.pinimg.com/1200x/5a/64/84/5a6484a1dd6cb505ab36a9b16ffeda46.jpg',
    description: 'A bright lemon yellow raw silk kurta beautifully decorated with pearls, white crystals, and resham threads. Features a relaxed straight comfort silhouette.',
    material: 'Premium Raw Silk with Viscose Lining',
    care: 'Dry clean only. Steam press only. Do not spray deodorants on the embellished collar.',
    artisanStory: 'The beadwork is completed by hand by specialist craftspeople in Karachi over two working days.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'kurta-3',
    title: 'Sanam Emerald Green Casual Cotton Kurta',
    category: 'Kurta',
    price: 11500,
    image: 'https://i.pinimg.com/736x/35/8b/6d/358b6d1c74d2a96fbc8a24347094b24a.jpg',
    description: 'A versatile deep emerald green casual kurta in soft pure cotton. Embellished with classic white geometric threadwork on the button placket and cuffs.',
    material: '100% Breathable Egyptian Cotton',
    care: 'Machine wash cold with similar colors. Line dry in shade. Warm iron.',
    artisanStory: 'Designed to represent the traditional, modest daily-wear kurta of the Punjab plains.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'kurta-4',
    title: 'Afreen Fuchsia Raw Silk Embroidered Kurta',
    category: 'Kurta',
    price: 15500,
    image: 'https://i.pinimg.com/736x/c5/36/74/c53674c144eadb0b5e906c4dbb4d369a.jpg',
    description: 'A vibrant fuchsia raw silk kurta featuring high-contrast orange and pink floral embroidery around the neckline, highlighting classic Kashmiri chain-stitch craft.',
    material: 'Premium Slub Raw Silk',
    care: 'Dry clean recommended. Gentle wash in cold water with mild detergent is possible.',
    artisanStory: 'Features beautiful "Kashiri" traditional chain-stitching done by hand by master craftsmen.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'kurta-5',
    title: 'Mahnoor Ice Blue Georgette Chikankari Kurta',
    category: 'Kurta',
    price: 13000,
    image: 'https://i.pinimg.com/webp/1200x/91/fa/9f/91fa9f368eeda10ffd6deea9407714c8.webp',
    description: 'An elegant ice blue georgette kurta showcasing gorgeous shadow chikankari floral mesh across the front panel, lined with soft fine mulmul.',
    material: 'Premium Georgette with Pure Mulmul Cotton Lining',
    care: 'Dry clean or delicate hand wash inside a mesh laundry bag.',
    artisanStory: 'Handcrafted by female chikankari cooperatives near the historical city of Lucknow/Lahore, empowering local artisans.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'kurta-6',
    title: 'Zariyah Onyx Premium Handcrafted Kurta',
    category: 'Kurta',
    price: 16000,
    image: 'https://i.pinimg.com/736x/2c/49/c0/2c49c05eeae85e0906f20a9daeb891c3.jpg',
    description: 'An premium jet-black silk kurta adorned with stunning bronze tilla and charcoal wirework in heavy Mughal floral vines, designed for evening festivities.',
    material: 'High-Density Premium Raw Silk Blend',
    care: 'Dry clean only. Hang on wide hangers. Keep protected in plastic wrap.',
    artisanStory: 'Embellished with vintage Pakistani "Tilla" embroidery, replicating ancient imperial patterns.',
    sizes: ['S', 'M', 'L', 'XL']
  }
];
