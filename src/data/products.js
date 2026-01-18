// Product data for Mutiara Hearing - Professional Copy
export const products = [
  {
    id: 1,
    slug: 'intertone-rie-61-rhi',
    name: 'Intertone RIE 61 RHI',
    brand: 'Intertone',
    category: 'RIE',
    tagline: 'Kebebasan Mendengar Tanpa Batas',
    description: 'Alat bantu dengar generasi terbaru dengan teknologi rechargeable dan konektivitas Bluetooth. Nikmati pengalaman mendengar yang jernih dan nyaman sepanjang hari tanpa perlu khawatir mengganti baterai.',
    longDescription: `Intertone RIE 61 RHI merupakan solusi pendengaran premium yang dirancang untuk gaya hidup modern. Dengan teknologi Receiver-in-Ear (RIE) terkini, alat ini memberikan kualitas suara natural dan kejernihan optimal dalam berbagai situasi.

Dilengkapi dengan baterai rechargeable lithium-ion, Anda dapat menikmati penggunaan hingga 24 jam dengan sekali pengisian daya. Konektivitas Bluetooth memungkinkan streaming langsung dari smartphone, tablet, atau TV Anda.`,
    features: ['Rechargeable 24 Jam', 'Bluetooth 5.0', 'Noise Reduction AI', 'Water Resistant IP68'],
    specs: {
      type: 'Receiver-in-Ear (RIE)',
      battery: 'Lithium-ion Rechargeable',
      channels: '16 Channels',
      programs: '4 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_RIE_61_RHI_BLK.jpg',
    gallery: [
      '/images/products/INT_MV_RIE_61_RHI_BLK.jpg',
      '/images/products/INT_MV_RIE_61_RHI_Color_Line-up.jpg'
    ],
    popular: true
  },
  {
    id: 2,
    slug: 'intertone-bte-70',
    name: 'Intertone BTE 70',
    brand: 'Intertone',
    category: 'BTE',
    tagline: 'Keandalan untuk Setiap Momen',
    description: 'Behind-The-Ear hearing aid dengan desain ergonomis dan kualitas suara premium. Solusi ideal untuk gangguan pendengaran ringan hingga sedang.',
    longDescription: `Intertone BTE 70 adalah pilihan tepat bagi Anda yang mengutamakan kenyamanan dan keandalan. Desain behind-the-ear (BTE) klasik dengan teknologi modern memberikan performa optimal dan kemudahan penggunaan.

Dilengkapi dengan earmold yang dapat disesuaikan, alat ini memberikan kenyamanan maksimal untuk penggunaan sepanjang hari. Sistem feedback suppression canggih memastikan suara yang jernih tanpa denging.`,
    features: ['Comfortable Fit', 'Clear Sound', 'Feedback Suppression', 'Easy Controls'],
    specs: {
      type: 'Behind-The-Ear (BTE)',
      battery: 'Size 13 Zinc-Air',
      channels: '12 Channels',
      programs: '3 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_BTE_70_Hook_BLK.jpg',
    gallery: ['/images/products/INT_MV_BTE_70_Hook_BLK.jpg'],
    popular: true
  },
  {
    id: 3,
    slug: 'intertone-cic-w',
    name: 'Intertone CIC-W',
    brand: 'Intertone',
    category: 'CIC',
    tagline: 'Hampir Tidak Terlihat, Performa Maksimal',
    description: 'Completely-In-Canal hearing aid dengan ukuran terkecil. Tampil percaya diri dengan alat bantu dengar yang nyaris tak terlihat.',
    longDescription: `Intertone CIC-W adalah pilihan sempurna bagi Anda yang menginginkan diskrensi maksimal. Dengan desain completely-in-canal (CIC), alat ini tersembunyi di dalam saluran telinga dan hampir tidak terlihat oleh orang lain. 
    Meski berukuran kecil, CIC-W tetap memberikan kualitas suara premium dengan teknologi digital processing terkini. Ideal untuk gaya hidup aktif dan profesional.`,
    features: ['Nearly Invisible', 'Custom Molded', 'Natural Sound', 'Compact Design'],
    specs: {
      type: 'Completely-In-Canal (CIC)',
      battery: 'Size 10 Zinc-Air',
      channels: '8 Channels',
      programs: '2 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_CIC-W.jpg',
    gallery: [
      '/images/products/INT_MV_CIC-W.jpg',
      '/images/products/INT_MV_CIC-W_Color_Line-up.jpg'
    ],
    popular: true
  },
  {
    id: 4,
    slug: 'intertone-itc',
    name: 'Intertone ITC',
    brand: 'Intertone',
    category: 'ITC',
    tagline: 'Keseimbangan Sempurna',
    description: 'In-The-Canal hearing aid yang menggabungkan ukuran compact dengan kemudahan penggunaan. Pilihan ideal untuk berbagai kebutuhan.',
    longDescription: `Intertone ITC menawarkan keseimbangan sempurna antara ukuran, kenyamanan, dan performa. Desain in-the-canal membuatnya lebih discreet dibanding model BTE, namun tetap mudah dioperasikan.

Dengan kontrol volume yang terintegrasi dan multiple program, Anda dapat dengan mudah menyesuaikan pengaturan sesuai dengan lingkungan sekitar.`,
    features: ['Compact Size', 'Volume Control', 'Multi-Program', 'Easy to Use'],
    specs: {
      type: 'In-The-Canal (ITC)',
      battery: 'Size 312 Zinc-Air',
      channels: '10 Channels',
      programs: '3 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_ITC.jpg',
    gallery: [
      '/images/products/INT_MV_ITC.jpg',
      '/images/products/INT_MV_ITC_Color_Line-up.jpg'
    ],
    popular: false
  },
  {
    id: 5,
    slug: 'intertone-ite',
    name: 'Intertone ITE',
    brand: 'Intertone',
    category: 'ITE',
    tagline: 'Kenyamanan yang Dapat Diandalkan',
    description: 'In-The-Ear hearing aid dengan custom fit yang nyaman. Dirancang untuk kemudahan penggunaan dan performa konsisten.',
    longDescription: `Intertone ITE dirancang khusus untuk kenyamanan maksimal dengan custom molding yang pas di telinga Anda. Model in-the-ear ini memberikan kemudahan pengoperasian dengan tombol kontrol yang mudah dijangkau.

Cocok untuk pengguna yang membutuhkan alat bantu dengar dengan daya lebih besar namun tetap menginginkan tampilan yang tidak mencolok.`,
    features: ['Custom Fit', 'Easy Controls', 'Comfortable', 'Reliable Performance'],
    specs: {
      type: 'In-The-Ear (ITE)',
      battery: 'Size 312 Zinc-Air',
      channels: '10 Channels',
      programs: '3 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_ITE.jpg',
    gallery: ['/images/products/INT_MV_ITE.jpg'],
    popular: false
  },
  {
    id: 6,
    slug: 'intertone-mbte-65',
    name: 'Intertone MBTE 65',
    brand: 'Intertone',
    category: 'BTE',
    tagline: 'Ringan dan Elegan',
    description: 'Mini BTE dengan thin tube untuk tampilan yang lebih elegan dan nyaman. Solusi modern untuk penampilan stylish.',
    longDescription: `Intertone MBTE 65 adalah versi mini dari model BTE klasik, menawarkan tampilan yang lebih modern dan less visible. Thin tube yang digunakan memberikan kenyamanan ekstra dan mengurangi efek oklusi.

Dengan bobot yang sangat ringan, MBTE 65 memberikan kenyamanan sepanjang hari tanpa rasa berat atau tidak nyaman di belakang telinga.`,
    features: ['Mini Size', 'Thin Tube', 'Lightweight', 'Modern Design'],
    specs: {
      type: 'Mini Behind-The-Ear (MBTE)',
      battery: 'Size 312 Zinc-Air',
      channels: '12 Channels',
      programs: '3 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_MBTE_65_ThinTube_BLK.jpg',
    gallery: ['/images/products/INT_MV_MBTE_65_ThinTube_BLK.jpg'],
    popular: false
  },
  {
    id: 7,
    slug: 'intertone-pbte-80',
    name: 'Intertone PBTE 80',
    brand: 'Intertone',
    category: 'BTE',
    tagline: 'Kekuatan untuk Pendengaran Lebih Baik',
    description: 'Power BTE untuk gangguan pendengaran yang lebih berat. Amplifikasi tinggi dengan kualitas suara tetap jernih.',
    longDescription: `Intertone PBTE 80 dirancang khusus untuk pengguna dengan gangguan pendengaran sedang hingga berat. Dengan amplifikasi tinggi, alat ini memastikan Anda tidak melewatkan momen penting dalam hidup.

Metal hook yang kuat dan durable memberikan keandalan jangka panjang, sementara sistem processing digital menjaga kualitas suara tetap natural.`,
    features: ['High Power', 'Metal Hook', 'Robust Build', 'Clear Amplification'],
    specs: {
      type: 'Power Behind-The-Ear (PBTE)',
      battery: 'Size 13 Zinc-Air',
      channels: '12 Channels',
      programs: '3 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_PBTE_80_MetalHook_BLK.jpg',
    gallery: ['/images/products/INT_MV_PBTE_80_MetalHook_BLK.jpg'],
    popular: false
  },
  {
    id: 8,
    slug: 'intertone-spbte-90',
    name: 'Intertone SPBTE 90',
    brand: 'Intertone',
    category: 'BTE',
    tagline: 'Solusi untuk Gangguan Pendengaran Berat',
    description: 'Super Power BTE untuk gangguan pendengaran berat hingga sangat berat. Amplifikasi maksimum dengan teknologi terkini.',
    longDescription: `Intertone SPBTE 90 adalah solusi paling powerful dalam lineup Intertone, dirancang untuk gangguan pendengaran berat hingga profound. Dengan max output tertinggi, alat ini memastikan suara dapat terdengar dengan jelas.

Teknologi wind noise reduction dan feedback cancellation memastikan pengalaman mendengar yang nyaman dalam berbagai kondisi lingkungan.`,
    features: ['Super Power', 'Maximum Amplification', 'Wind Noise Reduction', 'Reliable'],
    specs: {
      type: 'Super Power Behind-The-Ear (SPBTE)',
      battery: 'Size 675 Zinc-Air',
      channels: '14 Channels',
      programs: '4 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_SPBTE_90_BLK.jpg',
    gallery: ['/images/products/INT_MV_SPBTE_90_BLK.jpg'],
    popular: false
  },
  {
    id: 9,
    slug: 'intertone-rie-61-312',
    name: 'Intertone RIE 61 312',
    brand: 'Intertone',
    category: 'RIE',
    tagline: 'Performa Premium, Harga Terjangkau',
    description: 'Receiver-In-Ear dengan baterai 312 untuk penggunaan harian yang efisien. Alternatif ekonomis dengan kualitas tetap premium.',
    longDescription: `Intertone RIE 61 312 menawarkan semua keunggulan teknologi RIE dengan opsi baterai zinc-air size 312 yang lebih ekonomis. Cocok untuk Anda yang menginginkan performa RIE tanpa fitur rechargeable.

Desain slim dan lightweight memberikan kenyamanan penggunaan sepanjang hari, sementara open-fit dome memungkinkan ventilasi natural untuk kenyamanan ekstra.`,
    features: ['Battery 312', 'RIE Technology', 'Natural Hearing', 'Economical'],
    specs: {
      type: 'Receiver-In-Ear (RIE)',
      battery: 'Size 312 Zinc-Air',
      channels: '14 Channels',
      programs: '4 Programs',
      warranty: '2 Tahun Garansi Resmi'
    },
    image: '/images/products/INT_MV_RIE_61_312_BLK.jpg',
    gallery: [
      '/images/products/INT_MV_RIE_61_312_BLK.jpg',
      '/images/products/INT_MV_RIE_61_312_Color_Line-up.jpg'
    ],
    popular: false
  },
  {
    id: 10,
    slug: 'intertone-desktop-charger',
    name: 'Intertone Desktop Charger',
    brand: 'Intertone',
    category: 'Accessories',
    tagline: 'Pengisian Daya Cepat dan Praktis',
    description: 'Desktop charger premium untuk mengisi daya alat bantu dengar rechargeable Intertone. Desain elegan untuk meja kerja Anda.',
    longDescription: `Intertone Desktop Charger adalah aksesori essential untuk pengguna alat bantu dengar rechargeable Intertone. Dengan desain compact dan elegan, charger ini cocok ditempatkan di meja kerja atau meja samping tempat tidur.

LED indicator memberikan informasi status pengisian daya secara real-time. Pengisian penuh hanya membutuhkan waktu 3 jam untuk penggunaan hingga 24 jam.`,
    features: ['Fast Charging 3 Jam', 'Compact Design', 'LED Indicator', 'Drying Function'],
    specs: {
      type: 'Desktop Charger',
      compatibility: 'RIE 61 RHI Series',
      chargingTime: '3 Jam (Full Charge)',
      input: 'USB-C',
      warranty: '1 Tahun Garansi'
    },
    image: '/images/products/INT_Desktop_Charge_Front.jpg',
    gallery: [
      '/images/products/INT_Desktop_Charge_Front.jpg',
      '/images/products/INT_Desktop_Charge_Back.jpg'
    ],
    popular: false
  }
];

export const categories = [
  { id: 'all', name: 'Semua Produk', icon: 'grid' },
  { id: 'BTE', name: 'Behind-The-Ear', icon: 'ear' },
  { id: 'RIE', name: 'Receiver-In-Ear', icon: 'radio' },
  { id: 'ITE', name: 'In-The-Ear', icon: 'circle' },
  { id: 'ITC', name: 'In-The-Canal', icon: 'minimize' },
  { id: 'CIC', name: 'Completely-In-Canal', icon: 'eye-off' },
  { id: 'Accessories', name: 'Aksesoris', icon: 'settings' }
];

export const brands = [
  { id: 'all', name: 'Semua Brand' },
  { id: 'Intertone', name: 'Intertone' },
  { id: 'Hansatone', name: 'Hansatone' }
];

// Helper function to get product by slug
export const getProductBySlug = (slug) => {
  return products.find(p => p.slug === slug);
};

// Helper function to get product by id
export const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

// Helper function to get related products
export const getRelatedProducts = (productId, limit = 3) => {
  const product = getProductById(productId);
  if (!product) return [];

  return products
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit);
};
