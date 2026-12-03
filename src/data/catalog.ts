import type {
  CollectionInfo,
  GalleryItem,
  OccasionInfo,
  ProductItem,
  StoreSettings,
} from '../types/store';

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/image_a635dd4a.png';
export const BOUTIQUE_TEAM_IMAGE = '/assets/aistudio/image_de7dc283.png';

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'luxury-boxes',
    image: '/assets/aistudio/image_6003ef7b.png',
    title: {
      ar: 'صناديق الهدايا الفاخرة',
      fr: 'Coffrets Cadeaux de Luxe',
      en: 'Luxury Gift Boxes',
    },
    description: {
      ar: 'علب عرض شفافة ومخملية منسقة بأناقة مع أشرطة الساتان وتفاصيل ذهبية.',
      fr: 'Écrins vitrines et coffrets velours ornés de rubans de satin et de détails raffinés.',
      en: 'Transparent showcase drawers and velvet keepsake boxes styled with satin ribbons.',
    },
  },
  {
    id: 'perfumes',
    image: '/assets/aistudio/image_57ad2601.png',
    title: {
      ar: 'العطور ومجموعات العناية',
      fr: 'Parfums & Soins Signature',
      en: 'Perfumes & Grooming',
    },
    description: {
      ar: 'مجموعات عطور فاخرة وتشكيلات عناية رجالية ونسائية في علب إهداء أنيقة.',
      fr: 'Coffrets de parfums d’exception et sélections de soins présentés avec distinction.',
      en: 'Collector fragrance sets and refined grooming assortments in signature boxes.',
    },
  },
  {
    id: 'wedding',
    image: '/assets/aistudio/image_4251fd05.png',
    title: {
      ar: 'هدايا الزفاف والخطوبة',
      fr: 'Mariage & Fiançailles',
      en: 'Wedding & Engagement',
    },
    description: {
      ar: 'تنسيقات ملكية للمصحف الشريف، الخواتم، اللباس التقليدي والورود الحمراء.',
      fr: 'Présentations nuptiales d’apparat pour alliances, Coran précieux, tenues et roses.',
      en: 'Royal wedding presentations featuring ring boxes, velvet Quran, bridal attire, and roses.',
    },
  },
  {
    id: 'romantic',
    image: '/assets/aistudio/image_b32458ce.png',
    title: {
      ar: 'الهدايا الرومانسية والباقات',
      fr: 'Cadeaux Romantiques & Bouquets',
      en: 'Romantic Gifts & Bouquets',
    },
    description: {
      ar: 'باقات الورود الحمراء الفاخرة وتنسيقات الشوكولاتة للمناسبات العاطفية.',
      fr: 'Bouquets de roses rouges et compositions gourmandes pour déclarer votre attention.',
      en: 'Lush crimson rose bouquets and sweet celebration arrangements.',
    },
  },
  {
    id: 'birthday',
    image: '/assets/aistudio/image_692994e4.png',
    title: {
      ar: 'هدايا أعياد الميلاد والمفاجآت',
      fr: 'Anniversaires & Surprises',
      en: 'Birthday & Special Surprises',
    },
    description: {
      ar: 'صناديق مفاجآت مميزة ومجموعات هدايا تناسب جميع الأعمار والاحتفالات.',
      fr: 'Coffrets festifs et écrins surprise conçus pour illuminer chaque anniversaire.',
      en: 'Joyful curated boxes and showcase cubes crafted for birthdays and milestones.',
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'ibraq-collector-box',
    image: '/assets/aistudio/image_57ad2601.png',
    collectionIds: ['perfumes', 'luxury-boxes'],
    occasionIds: ['eid', 'birthday', 'celebrations'],
    title: {
      ar: 'مجموعة عطور إبراق الفاخرة (9 قارورات)',
      fr: 'Coffret Collector Parfums IBRAQ (9 Flacons)',
      en: 'IBRAQ Collector Fragrance Box (9 Bottles)',
    },
    subtitle: {
      ar: 'العطور الفاخرة',
      fr: 'Parfums d’Exception',
      en: 'Fine Fragrances',
    },
    description: {
      ar: 'صندوق عرض فاخر من علامة إبراق بتصميم خريطة العالم الذهبية، يضم 9 عطور متنوعة مربوطة بشريط ساتان أسود أنيق.',
      fr: 'Coffret prestige IBRAQ illustré d’une carte du monde dorée, renfermant 9 flacons de parfum liés d’un ruban de satin noir.',
      en: 'Signature IBRAQ collector box with golden world-map lid artwork, housing 9 miniature fragrances tied with an embossed satin ribbon.',
    },
    includedItems: {
      ar: ['9 قارورات عطر متنوعة من IBRAQ', 'صندوق عرض صلب برسومات ذهبية', 'شريط ساتان أسود بشعار العلامة'],
      fr: ['9 flacons de parfum assortis IBRAQ', 'Coffret rigide à motif doré', 'Ruban de satin noir signature'],
      en: ['9 assorted IBRAQ fragrance bottles', 'Gold-accented collector box', 'Branded black satin ribbon'],
    },
    variations: {
      ar: ['التشكيلة الكاملة (9 عطور)'],
      fr: ['Édition complète (9 flacons)'],
      en: ['Complete 9-bottle set'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'royal-engagement-quran-box',
    image: '/assets/aistudio/image_4251fd05.png',
    collectionIds: ['wedding', 'luxury-boxes', 'romantic'],
    occasionIds: ['wedding', 'romantic'],
    title: {
      ar: 'صندوق الخطوبة والزفاف الملكي بالخط العربي',
      fr: 'Coffret Royal de Fiançailles & Mariage',
      en: 'Royal Calligraphy Engagement & Wedding Box',
    },
    subtitle: {
      ar: 'الزفاف والخطوبة',
      fr: 'Mariage & Fiançailles',
      en: 'Wedding & Engagement',
    },
    description: {
      ar: 'صندوق دائري مبطن بالمخمل الأسود مع عبارة "يا خيرة إختارها الله لي"، يضم مصحفاً شريفاً بغلاف مخملي فضي، علبة خواتم، وباقة ورد أحمر.',
      fr: 'Coffret rond en velours noir orné d’une calligraphie arabe, avec Coran à couverture velours argentée, écrin à alliances et roses rouges.',
      en: 'Round black-velvet keepsake box featuring Arabic calligraphy inside the lid, silver-velvet Quran, ring box, and fresh crimson roses.',
    },
    includedItems: {
      ar: ['صندوق دائري بعبارة خط عربي مخصصة', 'مصحف شريف بغلاف مخملي وزخرفة ذهبية', 'علبة خواتم وباقة ورد أحمر مع بتلات منثورة'],
      fr: ['Coffret rond avec calligraphie arabe', 'Coran relié velours avec ornements dorés', 'Écrin à bagues et roses rouges'],
      en: ['Round velvet box with Arabic calligraphy', 'Silver-velvet Holy Quran with gold detailing', 'Dual ring box & red rose arrangement'],
    },
    variations: {
      ar: ['مخمل أسود مع ورود حمراء'],
      fr: ['Velours noir & roses rouges'],
      en: ['Black velvet & crimson roses'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'rose-gold-drawer-beauty-box',
    image: '/assets/aistudio/image_6003ef7b.png',
    collectionIds: ['luxury-boxes', 'birthday', 'romantic'],
    occasionIds: ['birthday', 'romantic', 'eid'],
    title: {
      ar: 'صندوق العرض الوردي بدرج ومقبض ذهبي',
      fr: 'Écrin Vitrine Rose Poudré à Tiroir Doré',
      en: 'Rose-Gold Showcase Drawer Beauty Box',
    },
    subtitle: {
      ar: 'صناديق الهدايا الفاخرة',
      fr: 'Coffrets de Luxe',
      en: 'Luxury Gift Boxes',
    },
    description: {
      ar: 'صندوق عرض شفاف بإطار وردي معدني ودرج سفلي بمقبض ذهبي، يحتوي على عطر ومستحضرات تجميل منسقة داخل قلب ساتان مع شريط علوي.',
      fr: 'Vitrine transparente à finition rose métallisé et tiroir à anneau doré, garnie d’un parfum et de produits beauté dans un écrin cœur.',
      en: 'Transparent showcase display box with metallic blush trim and gold drawer pull, framing a heart-shaped beauty and fragrance arrangement.',
    },
    includedItems: {
      ar: ['علبة عرض شفافة بدرج ومقبض ذهبي', 'عطر نسائي ومستحضرات تجميل مختارة', 'تنسيق على شكل قلب وزهور ناعمة وشريط ساتان'],
      fr: ['Vitrine transparente avec tiroir doré', 'Parfum féminin et sélection beauté', 'Cœur satiné, fleurs et ruban'],
      en: ['Acrylic-front drawer showcase box', 'Fragrance & curated cosmetics', 'Heart base, floral filler & satin bow'],
    },
    variations: {
      ar: ['وردي لامع مع شريط ساتان'],
      fr: ['Rose poudré & ruban satin'],
      en: ['Metallic blush & satin ribbon'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'mens-lacoste-marble-heart',
    image: '/assets/aistudio/image_a2a75d41.png',
    collectionIds: ['luxury-boxes', 'perfumes', 'birthday'],
    occasionIds: ['birthday', 'celebrations', 'eid'],
    title: {
      ar: 'صندوق القلب الرخامي الرجالي الفاخر',
      fr: 'Coffret Cœur Marbre Noir pour Homme',
      en: 'Men’s Black Marble Heart Gift Box',
    },
    subtitle: {
      ar: 'هدايا رجالية',
      fr: 'Coffrets Homme',
      en: 'Men’s Signature Gifts',
    },
    description: {
      ar: 'صندوق على شكل قلب بنقشة الرخام الأسود وشريط أبيض، يضم عطر Lacoste، قبعة أنيقة، كوب حراري أسود، ساعة مكتب صغيرة ومنتجات عناية رجالية.',
      fr: 'Coffret cœur effet marbre noir avec ruban blanc, réunissant parfum Lacoste, casquette, mug isotherme, mini horloge et soins pour homme.',
      en: 'Marble-patterned heart gift box with white satin bow featuring Lacoste fragrance, cap, matte black flask, mini desk clock, and grooming items.',
    },
    includedItems: {
      ar: ['صندوق قلب رخامي أسود بشريط أبيض', 'عطر وقبعة Lacoste', 'مستلزمات عناية رجالية وكوب حراري وساعة صغيرة'],
      fr: ['Coffret cœur marbre noir', 'Parfum et casquette Lacoste', 'Soins homme, gourde isotherme et horloge'],
      en: ['Black marble heart box with ribbon', 'Lacoste fragrance & cap', 'Men’s grooming, thermal bottle & mini clock'],
    },
    variations: {
      ar: ['التنسيق الكامل بالرخام الأسود'],
      fr: ['Coffret marbre noir complet'],
      en: ['Black marble complete set'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'balea-men-blue-set',
    image: '/assets/aistudio/image_36925598.png',
    collectionIds: ['perfumes', 'birthday'],
    occasionIds: ['birthday', 'celebrations'],
    title: {
      ar: 'حقيبة الهدايا الزرقاء للعناية الرجالية Balea Men',
      fr: 'Sac Cadeau Soins Homme Balea Men Bleu',
      en: 'Balea Men Blue Grooming Gift Bag',
    },
    subtitle: {
      ar: 'العطور والعناية',
      fr: 'Parfums & Soins',
      en: 'Perfumes & Grooming',
    },
    description: {
      ar: 'حقيبة هدايا هندسية باللون الأزرق الداكن منسقة بمجموعة متكاملة من عطر ومنتجات العناية والتصفيف Balea Men مع زهور زرقاء.',
      fr: 'Sac cadeau géométrique bleu nuit garni d’un ensemble complet de parfum et soins Balea Men avec touches florales bleues.',
      en: 'Geometric navy gift bag curated with a complete Balea Men fragrance, shower, and styling assortment accented with blue florals.',
    },
    includedItems: {
      ar: ['حقيبة هدايا زرقاء بتصميم هندسي', 'عطر ومجموعة عناية وتصفيف Balea Men', 'زهور جافة باللون الأزرق وشريط منسق'],
      fr: ['Sac cadeau géométrique bleu', 'Assortiment parfum & soins Balea Men', 'Fleurs séchées bleues'],
      en: ['Geometric navy presentation bag', 'Balea Men fragrance & grooming set', 'Blue dried floral accents'],
    },
    variations: {
      ar: ['أزرق داكن'],
      fr: ['Bleu nuit'],
      en: ['Navy blue'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'yara-hello-kitty-pink-box',
    image: '/assets/aistudio/image_692994e4.png',
    collectionIds: ['birthday', 'luxury-boxes', 'romantic'],
    occasionIds: ['birthday', 'romantic', 'celebrations'],
    title: {
      ar: 'صندوق الهدايا الوردي الكبير يارا وهيلو كيتي',
      fr: 'Grand Coffret Rose Yara & Hello Kitty',
      en: 'Grand Pink Yara & Hello Kitty Gift Box',
    },
    subtitle: {
      ar: 'أعياد الميلاد والمفاجآت',
      fr: 'Anniversaires & Surprises',
      en: 'Birthday & Surprises',
    },
    description: {
      ar: 'صندوق هدايا وردي كبير مزين بزهور الجبسوفيليا الوردية ووردة مخملية، يضم دمية، كرة ثلجية، عطراً نسائياً ومستحضرات يارا.',
      fr: 'Grand coffret rose paré de gypsophile et d’une rose pastel, avec peluche, boule à neige, parfum et soins Yara.',
      en: 'Generous blush gift box decorated with pink gypsophila and a soft rose, holding a plush, snow globe, fragrance, and Yara beauty pieces.',
    },
    includedItems: {
      ar: ['صندوق عرض وردي كبير بشريط ساتان', 'عطر ومستحضرات يارا', 'دمية وكرة زجاجية وورود وردية'],
      fr: ['Grand coffret rose avec ruban', 'Parfum et soins Yara', 'Peluche, boule à neige et fleurs'],
      en: ['Large blush ribbon gift box', 'Yara fragrance & beauty items', 'Plush, snow globe & floral trim'],
    },
    variations: {
      ar: ['التشكيلة الوردية الكاملة'],
      fr: ['Édition rose complète'],
      en: ['Complete pink edition'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'mens-black-gold-cylinder',
    image: '/assets/aistudio/image_4c61921a.png',
    collectionIds: ['luxury-boxes', 'perfumes'],
    occasionIds: ['birthday', 'eid', 'celebrations'],
    title: {
      ar: 'العلبة الأسطوانية الملكية بالأسود والذهبي',
      fr: 'Coffret Cylindre Prestige Noir & Or',
      en: 'Black & Gold Royal Cylinder Box',
    },
    subtitle: {
      ar: 'صناديق الهدايا الفاخرة',
      fr: 'Coffrets de Luxe',
      en: 'Luxury Gift Boxes',
    },
    description: {
      ar: 'علبة أسطوانية منقوشة باللون الأسود مع شريط مزخرف بالذهبي، تحتوي على عطر ذهبي، بخاخ جسم، إكسسوار مكتب ذهبي وساعة/سوار أنيق.',
      fr: 'Boîte cylindrique noire embossée d’un ruban pailleté or, renfermant un parfum doré, déodorant, accessoire doré et bracelet.',
      en: 'Embossed black cylinder box tied with a gold-flecked ribbon, featuring a gold fragrance bottle, body spray, metallic accent piece, and bracelet.',
    },
    includedItems: {
      ar: ['علبة أسطوانية منقوشة بالأسود والذهبي', 'عطر رجالي وبخاخ ذهبي', 'إكسسوار ذهبي وزهور مجففة'],
      fr: ['Coffret cylindrique noir & or', 'Parfum et spray dorés', 'Accessoires métallisés et fleurs séchées'],
      en: ['Embossed black cylinder box', 'Gold fragrance & body spray', 'Gold accent ornament & dried florals'],
    },
    variations: {
      ar: ['أسود وذهبي'],
      fr: ['Noir & Or'],
      en: ['Black & Gold'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'acrylic-surprise-cube',
    image: '/assets/aistudio/image_4ce1780c.png',
    collectionIds: ['luxury-boxes', 'birthday'],
    occasionIds: ['birthday', 'wedding', 'celebrations'],
    title: {
      ar: 'صندوق الأكريليك الشفاف لتغليف المفاجآت والهواتف',
      fr: 'Écrin Acrylique Cristal pour Cadeaux & Smartphones',
      en: 'Crystal Acrylic Surprise Presentation Cube',
    },
    subtitle: {
      ar: 'التغليف الفاخر',
      fr: 'Écrins Sur Mesure',
      en: 'Luxury Packaging',
    },
    description: {
      ar: 'صندوق أكريليك شفاف بقاعدة بيضاء وشريط أورجانزا، مزيّن بلآلئ ذهبية وبتلات الورد الأحمر لتقديم الهواتف الذكية والهدايا القيمة بأسلوب مبهر.',
      fr: 'Cube en acrylique transparent sur socle blanc avec ruban organza, perles dorées et pétales de roses rouges pour sublimer un smartphone ou un présent précieux.',
      en: 'Crystal-clear acrylic display cube on a white base with ivory ribbon, gold pearls, and crimson rose petals—crafted to present smartphones or treasured keepsakes.',
    },
    includedItems: {
      ar: ['صندوق أكريليك شفاف بقاعدة صلبة', 'تزيين ببتلات الورد واللآلئ الذهبية', 'ربطة شريط أبيض/عاجي أنيقة'],
      fr: ['Cube acrylique transparent avec socle', 'Pétales de roses et perles dorées', 'Ruban organza ivoire'],
      en: ['Clear acrylic showcase cube', 'Rose petals & gold pearl accents', 'Ivory presentation ribbon'],
    },
    variations: {
      ar: ['تنسيق التغليف بالبتلات واللآلئ الذهبية'],
      fr: ['Habillage pétales & perles dorées'],
      en: ['Rose petals & gold pearls styling'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'bridal-karakou-presentation',
    image: '/assets/aistudio/image_b0d2d28a.png',
    collectionIds: ['wedding'],
    occasionIds: ['wedding'],
    title: {
      ar: 'تنسيق تغليف اللباس التقليدي للعروس (الكاراكو / القفطان)',
      fr: 'Présentation Nuptiale de Tenue Traditionnelle',
      en: 'Bridal Traditional Attire Presentation Tray',
    },
    subtitle: {
      ar: 'جهاز العروس والزفاف',
      fr: 'Trousseau & Mariage',
      en: 'Bridal Trousseau',
    },
    description: {
      ar: 'عرض احترافي وأنيق للباس العروس التقليدي المطرز بالذهبي على مجسم خاص، مع طرحة تول ووردة حمراء في الأعلى وإطار أبيض للتقديم.',
      fr: 'Mise en scène soignée de la tenue traditionnelle brodée d’or sur buste, accompagnée d’un voile en tulle, d’une rose rouge et d’un plateau blanc.',
      en: 'Bespoke presentation of gold-embroidered bridal attire displayed on a sculpted bust with sheer tulle veil, crimson rose crown, and crisp white tray.',
    },
    includedItems: {
      ar: ['تنسيق وعرض اللباس التقليدي على مجسم', 'طرحة تول وتاج ورد أحمر مع زهور بيضاء', 'إطار تقديم أبيض جاهز للتصوير والزفاف'],
      fr: ['Mise en valeur sur buste', 'Voile en tulle et rose rouge', 'Plateau de présentation blanc'],
      en: ['Sculpted bust styling', 'Tulle veil & crimson rose accent', 'White presentation frame'],
    },
    variations: {
      ar: ['تنسيق جهاز العروس'],
      fr: ['Présentation trousseau nuptial'],
      en: ['Bridal trousseau presentation'],
    },
    defaultPriceDzd: null,
  },
  {
    id: 'grand-red-roses-bouquet',
    image: '/assets/aistudio/image_b32458ce.png',
    collectionIds: ['romantic', 'wedding'],
    occasionIds: ['romantic', 'wedding', 'birthday'],
    title: {
      ar: 'باقة الورد الأحمر الملكية بالتغليف الأبيض الفاخر',
      fr: 'Bouquet Royal de Roses Rouges & Gypsophile',
      en: 'Grand Crimson Roses & Ivory Wrap Bouquet',
    },
    subtitle: {
      ar: 'الورود والباقات',
      fr: 'Bouquets & Fleurs',
      en: 'Floral Bouquets',
    },
    description: {
      ar: 'باقة دائرية غنية من الورود الحمراء المحاطة بزهور الجبسوفيليا البيضاء ومغلفة بطبقات ورقية مطوية باللون الأبيض العاجي.',
      fr: 'Bouquet rond généreux composé de roses rouges veloutées, entouré de gypsophile blanc et enveloppé d’un papier plissé ivoire.',
      en: 'Abundant dome of velvety red roses framed by delicate white baby’s breath and layered ivory pleated wrapping.',
    },
    includedItems: {
      ar: ['ورود حمراء منسقة بشكل قبة دائرية', 'إطار من أزهار الجبسوفيليا البيضاء', 'تغليف فاخر متعدد الطبقات باللون الأبيض'],
      fr: ['Roses rouges en dôme généreux', 'Couronne de gypsophile blanc', 'Emballage plissé blanc luxe'],
      en: ['Dome of crimson roses', 'White gypsophila halo', 'Layered ivory pleated wrap'],
    },
    variations: {
      ar: ['تغليف أبيض عاجي مع ورد أحمر'],
      fr: ['Papier ivoire & roses rouges'],
      en: ['Ivory wrap & crimson roses'],
    },
    defaultPriceDzd: null,
  },
];

export const OCCASIONS: OccasionInfo[] = [
  {
    id: 'wedding',
    targetCollection: 'wedding',
    image: '/assets/aistudio/image_4251fd05.png',
    title: {
      ar: 'الزفاف والخطوبة',
      fr: 'Mariages & Fiançailles',
      en: 'Weddings & Engagements',
    },
    subtitle: {
      ar: 'صناديق المصحف والخواتم وتغليف جهاز العروس',
      fr: 'Coffrets alliances, Coran et trousseau nuptial',
      en: 'Ring & Quran boxes and bridal trousseau styling',
    },
  },
  {
    id: 'birthday',
    targetCollection: 'birthday',
    image: '/assets/aistudio/image_692994e4.png',
    title: {
      ar: 'أعياد الميلاد',
      fr: 'Anniversaires',
      en: 'Birthdays',
    },
    subtitle: {
      ar: 'علب المفاجآت الملونة والهدايا الشبابية',
      fr: 'Coffrets surprise et sélections festives',
      en: 'Curated celebration boxes for her and him',
    },
  },
  {
    id: 'romantic',
    targetCollection: 'romantic',
    image: '/assets/aistudio/image_b32458ce.png',
    title: {
      ar: 'المناسبات الرومانسية والذكرى السنوية',
      fr: 'Anniversaires de Couple & Romance',
      en: 'Anniversaries & Romantic Moments',
    },
    subtitle: {
      ar: 'باقات الورد الأحمر وتنسيقات التجميل والعطور',
      fr: 'Bouquets de roses rouges et écrins raffinés',
      en: 'Crimson rose bouquets and keepsake drawers',
    },
  },
  {
    id: 'eid',
    targetCollection: 'perfumes',
    image: '/assets/aistudio/image_57ad2601.png',
    title: {
      ar: 'الأعياد والمناسبات الخاصة',
      fr: 'Aïd & Fêtes Spéciales',
      en: 'Eid & Special Celebrations',
    },
    subtitle: {
      ar: 'مجموعات العطور الفاخرة والصناديق الذهبية',
      fr: 'Coffrets de parfums et éditions dorées',
      en: 'Collector perfume suites and gold-trimmed gifts',
    },
  },
  {
    id: 'celebrations',
    targetCollection: 'luxury-boxes',
    image: '/assets/aistudio/image_4ce1780c.png',
    title: {
      ar: 'التخرج والمفاجآت الكبرى',
      fr: 'Réussites, Diplômes & Surprises',
      en: 'Graduations & Milestone Surprises',
    },
    subtitle: {
      ar: 'تغليف الأكريليك الشفاف والباقات الفاخرة',
      fr: 'Écrins acryliques et bouquets gourmands',
      en: 'Crystal display cubes and milestone gifts',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: '/assets/aistudio/image_4251fd05.png',
    category: { ar: 'الزفاف والخطوبة', fr: 'Mariage', en: 'Wedding' },
    caption: {
      ar: 'صندوق الخطوبة المخملي مع المصحف والورود الحمراء',
      fr: 'Coffret de fiançailles en velours noir et roses rouges',
      en: 'Velvet calligraphy engagement box with Quran and red roses',
    },
    linkedProductId: 'royal-engagement-quran-box',
  },
  {
    id: 'gal-2',
    image: '/assets/aistudio/image_57ad2601.png',
    category: { ar: 'العطور', fr: 'Parfums', en: 'Perfumes' },
    caption: {
      ar: 'مجموعة عطور إبراق داخل المتجر بجانب قوس التقديم الذهبي',
      fr: 'Coffret collector IBRAQ en boutique',
      en: 'IBRAQ 9-piece fragrance box inside the boutique',
    },
    linkedProductId: 'ibraq-collector-box',
  },
  {
    id: 'gal-3',
    image: '/assets/aistudio/image_6003ef7b.png',
    category: { ar: 'صناديق فاخرة', fr: 'Coffrets', en: 'Gift Boxes' },
    caption: {
      ar: 'علبة عرض وردية شفافة بدرج ومقبض ذهبي أمام لافتة قصر الهدايا',
      fr: 'Vitrine rose poudré à tiroir devant l’enseigne QASR AL-HADAYA',
      en: 'Rose-gold showcase drawer box in front of the boutique sign',
    },
    linkedProductId: 'rose-gold-drawer-beauty-box',
  },
  {
    id: 'gal-4',
    image: '/assets/aistudio/image_b0d2d28a.png',
    category: { ar: 'جهاز العروس', fr: 'Trousseau', en: 'Bridal' },
    caption: {
      ar: 'تغليف وتقديم اللباس التقليدي للعروس بطرحة ووردة حمراء',
      fr: 'Présentation de la tenue nuptiale traditionnelle',
      en: 'Traditional gold-embroidered bridal attire presentation',
    },
    linkedProductId: 'bridal-karakou-presentation',
  },
  {
    id: 'gal-5',
    image: '/assets/aistudio/image_de7dc283.png',
    category: { ar: 'باقات الاحتفال', fr: 'Bouquets', en: 'Boutique' },
    caption: {
      ar: 'باقة فيريرو روشيه وكيندر بوينو والورود الحمراء من داخل قصر الهدايا',
      fr: 'Bouquet gourmand Ferrero Rocher & Kinder Bueno en boutique',
      en: 'Boutique chocolate & crimson rose celebration bouquet',
    },
  },
  {
    id: 'gal-6',
    image: '/assets/aistudio/image_b32458ce.png',
    category: { ar: 'ورود', fr: 'Fleurs', en: 'Florals' },
    caption: {
      ar: 'باقة الورد الأحمر الكلاسيكية بالتغليف الأبيض المطوي',
      fr: 'Bouquet dôme de roses rouges et papier plissé blanc',
      en: 'Lush crimson rose dome wrapped in pleated ivory paper',
    },
    linkedProductId: 'grand-red-roses-bouquet',
  },
  {
    id: 'gal-7',
    image: '/assets/aistudio/image_4c61921a.png',
    category: { ar: 'هدايا رجالية', fr: 'Homme', en: 'Men’s Gifts' },
    caption: {
      ar: 'علبة أسطوانية منقوشة بالأسود والذهبي',
      fr: 'Coffret cylindrique noir embossé et ruban doré',
      en: 'Embossed black and gold cylinder gift arrangement',
    },
    linkedProductId: 'mens-black-gold-cylinder',
  },
  {
    id: 'gal-8',
    image: '/assets/aistudio/image_a2a75d41.png',
    category: { ar: 'هدايا رجالية', fr: 'Homme', en: 'Men’s Gifts' },
    caption: {
      ar: 'صندوق القلب الرخامي الأسود مع عطر وقبعة Lacoste',
      fr: 'Coffret cœur marbre noir Lacoste',
      en: 'Black marble heart box with Lacoste cap and fragrance',
    },
    linkedProductId: 'mens-lacoste-marble-heart',
  },
  {
    id: 'gal-9',
    image: '/assets/aistudio/image_692994e4.png',
    category: { ar: 'أعياد الميلاد', fr: 'Anniversaire', en: 'Birthday' },
    caption: {
      ar: 'صندوق هدايا وردي كبير بتنسيق يارا وهيلو كيتي',
      fr: 'Grand coffret rose Yara & Hello Kitty',
      en: 'Grand pink birthday gift box with floral detailing',
    },
    linkedProductId: 'yara-hello-kitty-pink-box',
  },
  {
    id: 'gal-10',
    image: '/assets/aistudio/image_4ce1780c.png',
    category: { ar: 'تغليف خاص', fr: 'Écrin Cristal', en: 'Packaging' },
    caption: {
      ar: 'تغليف أكريليك شفاف باللآلئ الذهبية والبتلات الحمراء',
      fr: 'Cube acrylique transparent avec perles dorées et pétales',
      en: 'Crystal acrylic cube with gold pearls and rose petals',
    },
    linkedProductId: 'acrylic-surprise-cube',
  },
  {
    id: 'gal-11',
    image: '/assets/aistudio/image_36925598.png',
    category: { ar: 'العناية الرجالية', fr: 'Soins Homme', en: 'Grooming' },
    caption: {
      ar: 'حقيبة هدايا زرقاء متكاملة للعناية الرجالية Balea Men',
      fr: 'Sac cadeau bleu Balea Men',
      en: 'Geometric blue Balea Men grooming gift bag',
    },
    linkedProductId: 'balea-men-blue-set',
  },
];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  whatsappNumber: '',
  instagramHandle: '',
  facebookPage: '',
  address: {
    ar: 'جيجل، الجزائر',
    fr: 'Jijel, Algérie',
    en: 'Jijel, Algeria',
  },
  aboutStory: {
    ar: 'في قصر الهدايا، نؤمن بأن كل هدية تحمل معنىً خاصاً. اكتشف هدايا جميلة، وتفاصيل أنيقة، ومفاجآت مدروسة بعناية لتجعل أهم لحظاتكم لا تُنسى.',
    fr: 'Chez Qasr Al-Hadaya, nous croyons que chaque cadeau porte une signification particulière. Découvrez de beaux cadeaux, des détails élégants et des surprises attentionnées pensées pour rendre vos moments les plus importants inoubliables.',
    en: 'At Qasr Al-Hadaya, we believe that every gift carries a special meaning. Discover beautiful gifts, elegant details, and thoughtful surprises designed to make your most important moments unforgettable.',
  },
  productOverrides: {},
};
