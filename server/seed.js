import db from './db.js';

const products = [
  // ── Egg Incubators ──────────────────────────────────────────────────────────
  {
    id: 'inc-001',
    slug: 'magnum-70-egg-incubator',
    name: 'Magnum 70 Egg Incubator',
    categorySlug: 'egg-incubators',
    price: 15000,
    compareAtPrice: 18000,
    images: [
      '/images/magnum_70_transparent.png',
      'https://5.imimg.com/data5/QJ/CP/XL/ANDROID-80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      'Fully automatic 70-egg incubator with HYLAM body, digital temperature control, and automatic egg turning. Compatible with chicken, duck, and quail eggs.',
    description:
      'The Magnum 70 is our most popular home-use incubator. Built with a thick HYLAM (thermocol + PVC laminate) body for superior insulation, it maintains a steady 37.5°C throughout the 21-day cycle. Auto egg-turning every 2 hours eliminates manual handling. Dual voltage input keeps it running during power cuts.',
    specs: {
      'Egg Capacity': '70 Eggs (chicken) / 120 Quail',
      'Incubation Type': 'Fully Automatic',
      'Body Material': 'HYLAM (Thermocol + PVC laminate)',
      'Turning Mechanism': 'Motor-driven auto turn every 2 hrs',
      'Operating Temperature': '37.5°C',
      'Temperature Control': 'Digital thermostat, ±0.1°C accuracy',
      'Humidity Control': 'Manual water tray + sensor alert',
      'Power': '120W',
      'Voltage': '220V AC / 12V DC (dual input)',
      'Warranty': '1 Year replacement + 3 Year service',
    },
    features: [
      'Dual power: AC mains + 12V DC (works during power cuts)',
      'Thick HYLAM insulation — maintains temperature through Kerala\'s humid heat',
      'Auto-stop turning on day 18 (lockdown mode)',
      'Compatible with chicken, duck, turkey, quail, emu eggs',
      'Hatching rate: 90–95% guaranteed',
    ],
    inStock: true,
    stockCount: 12,
    rating: 4.3,
    reviewCount: 81,
    isFeatured: true,
  },
  {
    id: 'inc-002',
    slug: 'magnum-100-egg-incubator',
    name: 'Magnum 100 Egg Incubator',
    categorySlug: 'egg-incubators',
    price: 20000,
    compareAtPrice: 24000,
    images: [
      '/images/magnum_chicks_transparent.png',
      'https://5.imimg.com/data5/ANDROID/Default/2026/4/600785547/CT/VF/LN/80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      'Fully automatic 100-egg incubator — ideal for small farm operations. HYLAM body, auto turning, digital controller.',
    description:
      'Bridging the gap between home and commercial, the Magnum 100 suits small poultry farms running continuous batches. Solid HYLAM construction retains heat efficiently, reducing electricity consumption. The digital controller keeps temperature within ±0.1°C across all 100 egg positions.',
    specs: {
      'Egg Capacity': '100 Eggs (chicken) / 180 Quail',
      'Incubation Type': 'Fully Automatic',
      'Body Material': 'HYLAM',
      'Turning Mechanism': 'Motorised roller system',
      'Operating Temperature': '37.5°C',
      'Temperature Control': 'Digital, ±0.1°C accuracy',
      'Humidity Control': 'Digital sensor with alarm',
      'Power': '150W',
      'Voltage': '220V AC',
      'Warranty': '1 Year replacement + 3 Year service',
    },
    features: [
      'Separate hatcher compartment for continuous batches',
      'Forced-air fan for uniform temperature across all trays',
      'Programmable lockdown (day 18) auto-stop',
      'Compatible with chicken, duck, turkey, pigeon, quail',
      '90–95% hatching rate guaranteed',
    ],
    inStock: true,
    stockCount: 7,
    rating: 4.4,
    reviewCount: 42,
    isFeatured: true,
  },
  {
    id: 'inc-003',
    slug: 'magnum-500-egg-setter-hatcher',
    name: 'Magnum 500 Egg Setter + Hatcher',
    categorySlug: 'egg-incubators',
    price: 40000,
    compareAtPrice: 48000,
    images: [
      '/images/magnum_500_transparent.png',
      'https://5.imimg.com/data5/YZ/QX/RO/SELLER-80524934/fully-automatic-egg-hatching-machine-for-home-use-500x500.jpg',
    ],
    shortDescription:
      'Commercial-grade 500-egg setter and hatcher combo with automatic turning, forced air, and HYLAM cabinet.',
    description:
      'The Magnum 500 is designed for commercial poultry farms running large batches. Separate setter and hatcher sections allow continuous incubation — load new eggs every week without disturbing hatching eggs. The forced-air fan system ensures uniform temperature to within ±0.1°C across the entire cabinet.',
    specs: {
      'Egg Capacity': '500 Eggs (setter + hatcher)',
      'Incubation Type': 'Fully Automatic',
      'Body Material': 'HYLAM Cabinet',
      'Turning Mechanism': 'Motorised trays, auto turn',
      'Operating Temperature': '37.5°C',
      'Temperature Control': 'Digital PID, ±0.05°C',
      'Air Circulation': 'Forced-air fan system',
      'Humidity Control': 'Auto with water reservoir alert',
      'Power': '400W',
      'Voltage': '220V AC',
      'Warranty': '1 Year replacement + 3 Year service',
    },
    features: [
      'Separate setter + hatcher for continuous batch production',
      'Forced-air fan for ±0.05°C uniformity',
      'Compatible with chicken, duck, turkey, emu eggs',
      'Lockable cabinet with viewing window',
      '90–95% hatching rate guaranteed',
    ],
    inStock: true,
    stockCount: 4,
    rating: 4.5,
    reviewCount: 28,
    isFeatured: false,
  },
  {
    id: 'inc-004',
    slug: 'magnum-1000-egg-hatching-machine',
    name: 'Magnum 1000 Egg Hatching Machine',
    categorySlug: 'egg-incubators',
    price: 59999,
    images: [
      'https://5.imimg.com/data5/EB/NJ/YE/ANDROID-80524934/product-jpeg-500x500.jpg',
      'https://5.imimg.com/data5/WB/SK/NO/ANDROID-80524934/beautyplus-20191022194132418-save-jpg-500x500.jpg',
    ],
    shortDescription:
      'Large-scale 1000-egg hatching machine for commercial poultry operations. MAGNUM brand, fully automatic, 90–95% hatch rate guaranteed.',
    description:
      'Built for large poultry farms and hatcheries, the Magnum 1000 processes 1000 eggs per cycle with industry-grade reliability. Multi-stage temperature zones ensure optimal conditions from day 1 through lockdown. 1-year replacement guarantee and 3-year service warranty included.',
    specs: {
      'Egg Capacity': '1000 Eggs (chicken)',
      'Incubation Type': 'Fully Automatic',
      'Body Material': 'HYLAM Cabinet',
      'Frequency': '50 Hz',
      'Operating Temperature': '37.5°C',
      'Temperature Controller': 'Automatic (multi-zone)',
      'Humidity Controller': 'Automatic with alert',
      'Hatching Rate': '90–95% guaranteed',
      'Compatible Eggs': 'Chicken, Duck, Pigeon, Quail, Turkey',
      'Warranty': '1 Year replacement + 3 Year service',
    },
    features: [
      '1-year replacement guarantee',
      '3-year service warranty (first year free)',
      'Multi-zone temperature control for 1000-egg uniformity',
      'Fully automatic — set and monitor, no manual turning',
      'Suitable for all poultry species',
    ],
    inStock: true,
    stockCount: 2,
    rating: 4.6,
    reviewCount: 18,
    isFeatured: false,
  },

  // ── Food Dehydrators / Dryers ─────────────────────────────────────────────────
  {
    id: 'deh-001',
    slug: 'magnum-spices-dryer-machine',
    name: 'Magnum Spices Dryer Machine',
    categorySlug: 'food-dehydrators',
    price: 28000,
    compareAtPrice: 34000,
    images: [
      '/images/magnum_spices_transparent.png',
      'https://5.imimg.com/data5/ANDROID/Default/2020/9/PJ/PB/VZ/80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      '10 kg capacity electric spices dryer for drying chilli, pepper, cardamom, turmeric and other spices. Tray-dryer design with even heat distribution.',
    description:
      'Engineered for spice farmers and processors in Kerala and across India, the Magnum Spices Dryer delivers consistent drying results for all major spice varieties. The tray dryer design circulates heated air evenly across each tray, eliminating hot spots that burn or under-dry product.',
    specs: {
      'Drying Capacity': '10–50 kg/hr (spices)',
      'Dryer Type': 'Tray Dryer',
      'Heating Source': 'Electric',
      'Temperature Range': '40–100°C',
      'Power': '1000W',
      'Voltage': '220V AC',
      'Material': 'MS body with SS food-contact surfaces',
      'Suitable For': 'Chilli, pepper, cardamom, turmeric, herbs',
      'Warranty': '1 Year',
    },
    features: [
      'Even heat distribution — no hot spots',
      'Adjustable temperature 40–100°C',
      'Removable trays for easy cleaning',
      'Ideal for chilli, pepper, cardamom, turmeric, herbs',
    ],
    inStock: true,
    stockCount: 6,
    rating: 4.4,
    reviewCount: 31,
    isFeatured: true,
    isNew: true,
  },
  {
    id: 'deh-002',
    slug: 'magnum-tray-dryer-12-tray',
    name: 'Magnum Tray Dryer — 12 Tray (Full SS)',
    categorySlug: 'food-dehydrators',
    price: 110000,
    images: [
      'https://5.imimg.com/data5/OQ/UH/VZ/ANDROID-80524934/product-jpeg-500x500.jpg',
      'https://5.imimg.com/data5/ANDROID/Default/2026/6/617072461/GQ/ME/KX/80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      '12-tray full stainless steel tray dryer (SS304) for commercial food drying. Suitable for fruits, vegetables, meat, fish, and herbs.',
    description:
      'The Magnum 12-Tray Full SS Dryer is constructed entirely in food-grade SS304 stainless steel — body, trays, and internal fitments. Designed for commercial processors, food units, and farm cooperatives that need reliable, hygienic drying at scale.',
    specs: {
      'Number of Trays': '12',
      'Tray Size': '32 × 16 × 1.25 inch',
      'Contact Material': 'SS304 Stainless Steel',
      'Body Material': 'SS304 (full)',
      'Temperature Range': '40–100°C',
      'Heating Source': 'Electric',
      'Suitable For': 'Fruits, vegetables, meat, fish, spices, herbs',
      'Warranty': '2 Years',
    },
    features: [
      'Full SS304 construction — food-grade and FSSAI-compliant',
      'Easy-clean removable SS trays',
      'Uniform airflow across all 12 trays',
      'Commercial-grade motor and heating elements',
    ],
    inStock: true,
    stockCount: 3,
    rating: 4.6,
    reviewCount: 14,
    isFeatured: false,
  },
  {
    id: 'deh-003',
    slug: 'magnum-copra-dryer-250kg',
    name: 'Magnum Copra Dryer Machine — 250 kg',
    categorySlug: 'food-dehydrators',
    price: 170000,
    compareAtPrice: 200000,
    images: [
      'https://5.imimg.com/data5/SELLER/Default/2022/9/JG/EX/KI/80524934/copra-dryer-500x500.png',
      'https://5.imimg.com/data5/OQ/UH/VZ/ANDROID-80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      '250 kg/batch electric copra dryer machine (batch type). 24 trays, ideal for coconut farmers and copra processors in Kerala.',
    description:
      'Designed specifically for Kerala\'s copra industry, the Magnum Copra Dryer processes 250 kg of coconut per batch. Electric heating eliminates the smoke and inconsistency of traditional kilns, delivering uniformly dried copra with higher oil yield and better market value.',
    specs: {
      'Batch Capacity': '250 kg',
      'Number of Trays': '24',
      'Dryer Type': 'Batch type electric',
      'Heating Source': 'Electrical',
      'Temperature Range': '50–90°C',
      'Material': 'MS body with SS trays',
      'Suitable For': 'Copra, coconut, large-batch drying',
      'Warranty': '1 Year',
    },
    features: [
      'Electric heating — no smoke, no inconsistency',
      'Uniform drying for higher oil yield and better copra grade',
      '24 large trays for maximum batch throughput',
      'Ideal for Kerala coconut farmers and copra cooperatives',
    ],
    inStock: true,
    stockCount: 2,
    rating: 4.5,
    reviewCount: 9,
    isFeatured: false,
  },
  {
    id: 'deh-004',
    slug: 'magnum-food-dehydrator-48-tray',
    name: 'Magnum Food Dehydrator — 48 Tray (Full SS)',
    categorySlug: 'food-dehydrators',
    price: 215000,
    images: [
      '/images/magnum_dryer_transparent.png',
      'https://5.imimg.com/data5/ANDROID/Default/2026/6/617072461/GQ/ME/KX/80524934/product-jpeg-500x500.jpg',
    ],
    shortDescription:
      'Large-scale 48-tray full stainless steel food dehydrator. Temperature range 40–100°C. Ideal for industrial food processing units.',
    description:
      'Our largest dehydrator, the Magnum 48-Tray is built for industrial food processors, export units, and large cooperatives. Full SS304 construction ensures compliance with food safety standards. Forced-air circulation and precise temperature control guarantee consistent output across all 48 trays.',
    specs: {
      'Number of Trays': '48',
      'Material': 'Full Stainless Steel (SS304)',
      'Temperature Range': '40–100°C',
      'Frequency': '50 Hz',
      'Heating Source': 'Electric',
      'Suitable For': 'Fruits, vegetables, fish, meat, spices, herbs, copra',
      'Warranty': '2 Years',
    },
    features: [
      'Full SS304 — meets FSSAI and export-grade standards',
      '48 trays for maximum commercial output',
      'Forced-air system for uniform drying across all levels',
      'Digital temperature control 40–100°C',
    ],
    inStock: true,
    stockCount: 1,
    rating: 4.7,
    reviewCount: 6,
    isFeatured: false,
  }
];

const seed = () => {
  db.serialize(() => {
    products.forEach((product) => {
      const { id, slug, name, categorySlug, price, compareAtPrice, images, shortDescription, description, specs, features, inStock, stockCount, rating, reviewCount, isFeatured } = product;
      const isNew = product.isNew || false;
      
      const query = `
        INSERT OR IGNORE INTO products (id, slug, name, categorySlug, price, compareAtPrice, images, shortDescription, description, specs, features, inStock, stockCount, rating, reviewCount, isFeatured, isNew)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const params = [
        id, slug, name, categorySlug, price, compareAtPrice, 
        JSON.stringify(images || []), shortDescription, description, 
        JSON.stringify(specs || {}), JSON.stringify(features || []), 
        inStock ? 1 : 0, stockCount, rating, reviewCount, 
        isFeatured ? 1 : 0, isNew ? 1 : 0
      ];

      db.run(query, params, (err) => {
        if (err) {
          console.error('Error inserting product:', err);
        } else {
          console.log(`Seeded ${name}`);
        }
      });
    });
  });
};

setTimeout(() => {
  seed();
}, 1000); // give DB time to initialize
