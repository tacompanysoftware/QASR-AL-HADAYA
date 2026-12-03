import type { Language } from '../types/store';

export interface TranslationDictionary {
  brandName: string;
  brandSubtitle: string;
  locationBadge: string;
  nav: {
    home: string;
    collections: string;
    occasions: string;
    about: string;
    gallery: string;
    contact: string;
    shopGifts: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    photoCaptionPrimary: string;
    photoCaptionSecondary: string;
  };
  collections: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreButton: string;
    allTab: string;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearFilters: string;
    emptyState: string;
    priceOnRequest: string;
    currencySuffix: string;
    viewProduct: string;
    orderWhatsapp: string;
    variationsLabel: string;
    includedLabel: string;
    closeModal: string;
    availableLabel: string;
    customizeHint: string;
  };
  occasions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    inquireLabel: string;
  };
  presentation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    defaultStory: string;
    locationLabel: string;
    orderCta: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    previous: string;
    next: string;
    close: string;
    inquireGift: string;
    counterSeparator: string;
  };
  orderModal: {
    title: string;
    subtitle: string;
    productLabel: string;
    variationLabel: string;
    noVariation: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    fulfillmentLabel: string;
    deliveryOption: string;
    pickupOption: string;
    addressLabel: string;
    addressPlaceholder: string;
    giftMessageLabel: string;
    giftMessagePlaceholder: string;
    previewLabel: string;
    sendButton: string;
    copyButton: string;
    copiedButton: string;
    missingWhatsappTitle: string;
    missingWhatsappBody: string;
    configureWhatsappAction: string;
    validation: {
      nameRequired: string;
      phoneRequired: string;
      addressRequired: string;
    };
  };
  settingsModal: {
    openButton: string;
    title: string;
    subtitle: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    whatsappHelp: string;
    instagramLabel: string;
    facebookLabel: string;
    addressLabel: string;
    storyLabel: string;
    productsSectionTitle: string;
    pricePlaceholder: string;
    variationsPlaceholder: string;
    availabilityPlaceholder: string;
    saveButton: string;
    resetButton: string;
    savedMessage: string;
    closeButton: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    contactHeading: string;
    socialHeading: string;
    whatsappLabel: string;
    whatsappNotSet: string;
    instagramLabel: string;
    facebookLabel: string;
    socialNotSet: string;
    locationValue: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ar: {
    brandName: 'قصر الهدايا',
    brandSubtitle: 'QASR AL-HADAYA',
    locationBadge: 'جيجل، الجزائر',
    nav: {
      home: 'الرئيسية',
      collections: 'المجموعات',
      occasions: 'المناسبات',
      about: 'من نحن',
      gallery: 'المعرض',
      contact: 'تواصل معنا',
      shopGifts: 'تسوق الهدايا',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      eyebrow: 'قصر الهدايا · جيجل، الجزائر',
      headline: 'لكل هدية لمسة من الفخامة',
      supporting: 'اكتشف هدايا راقية ومفاجآت أنيقة لكل لحظة مميزة، من صناديق المناسبات الكبرى إلى العطور وتنسيقات الورود.',
      primaryCta: 'اكتشف مجموعاتنا',
      secondaryCta: 'اطلب عبر واتساب',
      photoCaptionPrimary: 'تنسيقات الزفاف والخطوبة الملكية',
      photoCaptionSecondary: 'مجموعات العطور وصناديق العرض الفاخرة',
    },
    collections: {
      eyebrow: 'مجموعات البوتيك',
      title: 'تشكيلات مختارة بعناية لكل ذوق',
      subtitle: 'تصاميم وتنسيقات حقيقية من متجر قصر الهدايا في جيجل، مُعدّة بتفاصيل فاخرة تليق بمناسباتكم.',
      exploreButton: 'استكشف المجموعة',
      allTab: 'جميع الهدايا',
    },
    products: {
      eyebrow: 'معرض المنتجات',
      title: 'هدايا قصر الهدايا',
      subtitle: 'اختر هديتك واطلع على محتوياتها وتفاصيل تغليفها، ثم أرسل طلبك مباشرة عبر واتساب.',
      searchPlaceholder: 'ابحث عن هدية أو مناسبة...',
      clearFilters: 'عرض الكل',
      emptyState: 'لا توجد منتجات مطابقة لبحثك حالياً.',
      priceOnRequest: 'السعر عند الطلب',
      currencySuffix: 'دج',
      viewProduct: 'عرض المنتج',
      orderWhatsapp: 'اطلب عبر واتساب',
      variationsLabel: 'الخيارات المتوفرة',
      includedLabel: 'محتويات التنسيق',
      closeModal: 'إغلاق',
      availableLabel: 'التوفر والتفاصيل',
      customizeHint: 'تخصيص الأسعار وبيانات المتجر',
    },
    occasions: {
      eyebrow: 'هدايا حسب المناسبة',
      title: 'اجعل كل مناسبة لحظة لا تُنسى',
      subtitle: 'من حفلات الزفاف والخطوبة إلى أعياد الميلاد والمفاجآت الرومانسية والأعياد المباركة.',
      ctaLabel: 'تصفح هدايا المناسبة',
      inquireLabel: 'استفسار عبر واتساب',
    },
    presentation: {
      eyebrow: 'فن التقديم والتغليف',
      title: 'أناقة في التفاصيل، وهدية من القلب',
      subtitle: 'في قصر الهدايا، يبدأ سحر الهدية من لحظة رؤيتها؛ صناديق مخملية، علب أكريليك شفافة، أشرطة ساتان فاخرة، ولمسات ورد طبيعي ومنسّق.',
      points: [
        {
          title: 'صناديق مخملية وأكريليك راقية',
          description: 'تغليف متين وأنيق يبرز قيمة كل قطعة داخل الصندوق ويحفظها بشكل فاخر.',
        },
        {
          title: 'تزيين بالورود والأشرطة الساتان',
          description: 'لمسات زهرية متناسقة وأشرطة مزخرفة تضفي طابعاً احتفالياً لا يُنسى.',
        },
        {
          title: 'تنسيق مخصص لمناسباتكم',
          description: 'ترتيب متكامل يناسب الخطوبة والزفاف وأعياد الميلاد ومفاجآتكم الخاصة.',
        },
      ],
    },
    about: {
      eyebrow: 'قصتنا في جيجل',
      title: 'مرحباً بكم في قصر الهدايا',
      defaultStory: 'في قصر الهدايا، نؤمن بأن كل هدية تحمل معنىً خاصاً. اكتشف هدايا جميلة، وتفاصيل أنيقة، ومفاجآت مدروسة بعناية لتجعل أهم لحظاتكم لا تُنسى.',
      locationLabel: 'جيجل، الجزائر',
      orderCta: 'تواصل معنا عبر واتساب',
    },
    gallery: {
      eyebrow: 'معرض الصور الحقيقية',
      title: 'لقطات من داخل قصر الهدايا',
      subtitle: 'تصفح صوراً حقيقية لتنسيقات الهدايا، العطور، علب المناسبات، وتفاصيل التغليف في متجرنا.',
      previous: 'الصورة السابقة',
      next: 'الصورة التالية',
      close: 'إغلاق المعرض',
      inquireGift: 'اطلب تنسيقاً مشابهاً',
      counterSeparator: '/',
    },
    orderModal: {
      title: 'الطلب عبر واتساب',
      subtitle: 'املأ بياناتك وسنجهز رسالة طلب مرتبة لإرسالها مباشرة إلى فريق قصر الهدايا.',
      productLabel: 'الهدية المختارة',
      variationLabel: 'اللون / التنسيق المطلوب',
      noVariation: 'التنسيق القياسي كما في الصورة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: 'مثال: 0550 00 00 00',
      fulfillmentLabel: 'طريقة الاستلام',
      deliveryOption: 'توصيل في جيجل / الولاية',
      pickupOption: 'استلام من متجر قصر الهدايا (جيجل)',
      addressLabel: 'عنوان التوصيل',
      addressPlaceholder: 'الحي، البلدية، جيجل',
      giftMessageLabel: 'رسالة الإهداء (اختياري)',
      giftMessagePlaceholder: 'اكتب عبارة تود إرفاقها مع الهدية...',
      previewLabel: 'معاينة رسالة واتساب',
      sendButton: 'إرسال الطلب عبر واتساب',
      copyButton: 'نسخ رسالة الطلب',
      copiedButton: 'تم نسخ الرسالة',
      missingWhatsappTitle: 'رقم واتساب المتجر غير مضاف بعد',
      missingWhatsappBody: 'لإرسال الطلب مباشرة، يرجى إضافة رقم واتساب المتجر المعتمد في إعدادات المتجر، أو نسخ نص الطلب أدناه.',
      configureWhatsappAction: 'إعداد رقم الواتساب',
      validation: {
        nameRequired: 'يرجى إدخال الاسم الكامل.',
        phoneRequired: 'يرجى إدخال رقم الهاتف.',
        addressRequired: 'يرجى إدخال عنوان التوصيل عند اختيار التوصيل.',
      },
    },
    settingsModal: {
      openButton: 'تخصيص بيانات المتجر والأسعار',
      title: 'تخصيص بيانات المتجر والمنتجات',
      subtitle: 'أضف رقم الواتساب المعتمد، روابط التواصل، العنوان الدقيق في جيجل، والأسعار دون الحاجة لتعديل الكود.',
      whatsappLabel: 'رقم واتساب المتجر (مع رمز الدولة)',
      whatsappPlaceholder: 'مثال: +213 555 12 34 56',
      whatsappHelp: 'يُستخدم هذا الرقم لفتح محادثة الطلب مباشرة عبر واتساب.',
      instagramLabel: 'حساب إنستغرام',
      facebookLabel: 'صفحة فيسبوك',
      addressLabel: 'عنوان المتجر في جيجل',
      storyLabel: 'نبذة عن قصر الهدايا',
      productsSectionTitle: 'الأسعار والتفاصيل القابلة للتعديل',
      pricePlaceholder: 'السعر (دج) — اتركه فارغاً لعرض عند الطلب',
      variationsPlaceholder: 'الخيارات المتاحة (مفصولة بفاصلة)',
      availabilityPlaceholder: 'ملاحظة التوفر (مثال: متوفر للطلب المسبق)',
      saveButton: 'حفظ التعديلات',
      resetButton: 'استعادة الافتراضي',
      savedMessage: 'تم حفظ التعديلات في المتصفح بنجاح.',
      closeButton: 'إغلاق',
    },
    footer: {
      tagline: 'بوتيك الهدايا الفاخرة وتنسيقات المناسبات الخاصة في جيجل، الجزائر.',
      navigationHeading: 'روابط سريعة',
      contactHeading: 'معلومات التواصل',
      socialHeading: 'تواصل معنا',
      whatsappLabel: 'واتساب',
      whatsappNotSet: 'يُضاف من إعدادات المتجر',
      instagramLabel: 'إنستغرام',
      facebookLabel: 'فيسبوك',
      socialNotSet: 'غير مضاف بعد',
      locationValue: 'جيجل، الجزائر',
      copyright: '© قصر الهدايا (QASR AL-HADAYA). جميع الحقوق محفوظة.',
    },
  },
  fr: {
    brandName: 'QASR AL-HADAYA',
    brandSubtitle: 'قصر الهدايا',
    locationBadge: 'Jijel, Algérie',
    nav: {
      home: 'Accueil',
      collections: 'Collections',
      occasions: 'Occasions',
      about: 'À propos',
      gallery: 'Galerie',
      contact: 'Contact',
      shopGifts: 'Offrir un Cadeau',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
    },
    hero: {
      eyebrow: 'QASR AL-HADAYA · Jijel, Algérie',
      headline: 'Chaque Cadeau Mérite une Touche Royale.',
      supporting: 'Découvrez des cadeaux raffinés et de magnifiques surprises pour chaque moment précieux : coffrets de luxe, parfums, créations de mariage et bouquets.',
      primaryCta: 'Découvrir nos Collections',
      secondaryCta: 'Commander sur WhatsApp',
      photoCaptionPrimary: 'Coffrets royaux de mariage & fiançailles',
      photoCaptionSecondary: 'Parfums d’exception & écrins sur mesure',
    },
    collections: {
      eyebrow: 'Nos Collections',
      title: 'Des sélections pensées pour chaque attention',
      subtitle: 'Des compositions authentiques issues de notre boutique à Jijel, présentées avec raffinement et souci du détail.',
      exploreButton: 'Explorer la collection',
      allTab: 'Tous les cadeaux',
    },
    products: {
      eyebrow: 'Catalogue Boutique',
      title: 'Créations QASR AL-HADAYA',
      subtitle: 'Consultez nos créations réelles, choisissez la présentation souhaitée et finalisez votre commande directement via WhatsApp.',
      searchPlaceholder: 'Rechercher un cadeau ou une occasion...',
      clearFilters: 'Tout afficher',
      emptyState: 'Aucun cadeau ne correspond à votre recherche.',
      priceOnRequest: 'Prix sur demande',
      currencySuffix: 'DZD',
      viewProduct: 'Voir le produit',
      orderWhatsapp: 'Commander via WhatsApp',
      variationsLabel: 'Options disponibles',
      includedLabel: 'Composition du coffret',
      closeModal: 'Fermer',
      availableLabel: 'Disponibilité & détails',
      customizeHint: 'Personnaliser les prix & coordonnées',
    },
    occasions: {
      eyebrow: 'Moments Précieux',
      title: 'Rendez Chaque Instant Inoubliable',
      subtitle: 'Des cadeaux adaptés aux mariages, fiançailles, anniversaires, célébrations romantiques et fêtes.',
      ctaLabel: 'Voir cette collection',
      inquireLabel: 'Demander sur WhatsApp',
    },
    presentation: {
      eyebrow: 'L’Art de la Présentation',
      title: 'Présenté avec Élégance. Choisi avec Cœur.',
      subtitle: 'Chez Qasr Al-Hadaya, l’émotion commence au premier regard : coffrets velours, vitrines acryliques transparentes, rubans de satin et compositions florales.',
      points: [
        {
          title: 'Coffrets velours & écrins acryliques',
          description: 'Des présentations structurées et lumineuses qui subliment chaque article offert.',
        },
        {
          title: 'Rubans de satin & touches florales',
          description: 'Un assemblage harmonieux de roses, feuillages et rubans soigneusement noués.',
        },
        {
          title: 'Compositions pour grandes occasions',
          description: 'Des écrins pensés pour la demande en mariage, le trousseau nuptial et les célébrations.',
        },
      ],
    },
    about: {
      eyebrow: 'Notre Boutique à Jijel',
      title: 'Bienvenue chez QASR AL-HADAYA',
      defaultStory: 'Chez Qasr Al-Hadaya, nous croyons que chaque cadeau porte une signification particulière. Découvrez de beaux cadeaux, des détails élégants et des surprises attentionnées pensées pour rendre vos moments les plus importants inoubliables.',
      locationLabel: 'Jijel, Algérie',
      orderCta: 'Contacter sur WhatsApp',
    },
    gallery: {
      eyebrow: 'Galerie Authentique',
      title: 'Instants Choisis à la Boutique',
      subtitle: 'Parcourez nos photographies réelles de coffrets, parfums, bouquets et présentations sur mesure.',
      previous: 'Photo précédente',
      next: 'Photo suivante',
      close: 'Fermer la galerie',
      inquireGift: 'Commander un style similaire',
      counterSeparator: '/',
    },
    orderModal: {
      title: 'Commander via WhatsApp',
      subtitle: 'Renseignez vos informations pour préparer un message complet destiné à QASR AL-HADAYA.',
      productLabel: 'Cadeau sélectionné',
      variationLabel: 'Variation / Présentation',
      noVariation: 'Présentation standard (identique à la photo)',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom complet',
      phoneLabel: 'Numéro de téléphone',
      phonePlaceholder: 'Ex : 0550 00 00 00',
      fulfillmentLabel: 'Mode de réception',
      deliveryOption: 'Livraison (Jijel)',
      pickupOption: 'Retrait en boutique (Jijel)',
      addressLabel: 'Adresse de livraison',
      addressPlaceholder: 'Quartier, commune, Jijel',
      giftMessageLabel: 'Message personnel (optionnel)',
      giftMessagePlaceholder: 'Écrivez un mot doux à joindre au cadeau...',
      previewLabel: 'Aperçu du message WhatsApp',
      sendButton: 'Envoyer via WhatsApp',
      copyButton: 'Copier le message',
      copiedButton: 'Message copié',
      missingWhatsappTitle: 'Numéro WhatsApp non encore configuré',
      missingWhatsappBody: 'Renseignez le numéro WhatsApp vérifié de la boutique dans les paramètres du magasin, ou copiez le message préparé ci-dessous.',
      configureWhatsappAction: 'Configurer WhatsApp',
      validation: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        phoneRequired: 'Veuillez saisir votre numéro de téléphone.',
        addressRequired: 'Veuillez indiquer l’adresse de livraison.',
      },
    },
    settingsModal: {
      openButton: 'Personnaliser la boutique & les prix',
      title: 'Paramètres de la Boutique & Prix',
      subtitle: 'Mettez à jour le numéro WhatsApp officiel, les réseaux sociaux, l’adresse à Jijel et les prix de chaque création.',
      whatsappLabel: 'Numéro WhatsApp officiel (avec indicatif)',
      whatsappPlaceholder: 'Ex : +213 555 12 34 56',
      whatsappHelp: 'Ce numéro permet aux clients d’envoyer leurs commandes directement sur WhatsApp.',
      instagramLabel: 'Compte Instagram',
      facebookLabel: 'Page Facebook',
      addressLabel: 'Adresse à Jijel',
      storyLabel: 'Présentation de la marque',
      productsSectionTitle: 'Prix & options des produits',
      pricePlaceholder: 'Prix (DZD) — laisser vide pour « Sur demande »',
      variationsPlaceholder: 'Variantes (séparées par des virgules)',
      availabilityPlaceholder: 'Note de disponibilité',
      saveButton: 'Enregistrer',
      resetButton: 'Réinitialiser',
      savedMessage: 'Modifications enregistrées localement.',
      closeButton: 'Fermer',
    },
    footer: {
      tagline: 'Boutique de cadeaux de luxe et présentations d’exception à Jijel, Algérie.',
      navigationHeading: 'Navigation',
      contactHeading: 'Coordonnées',
      socialHeading: 'Réseaux',
      whatsappLabel: 'WhatsApp',
      whatsappNotSet: 'À configurer dans les paramètres',
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
      socialNotSet: 'Non renseigné',
      locationValue: 'Jijel, Algérie',
      copyright: '© QASR AL-HADAYA — قصر الهدايا. Tous droits réservés.',
    },
  },
  en: {
    brandName: 'QASR AL-HADAYA',
    brandSubtitle: 'قصر الهدايا',
    locationBadge: 'Jijel, Algeria',
    nav: {
      home: 'Home',
      collections: 'Collections',
      occasions: 'Special Occasions',
      about: 'About Us',
      gallery: 'Gallery',
      contact: 'Contact',
      shopGifts: 'Shop Gifts',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'QASR AL-HADAYA · Jijel, Algeria',
      headline: 'Every Gift Deserves a Royal Touch.',
      supporting: 'Discover elegant gifts and beautiful surprises for every special moment — from royal celebration boxes and fine fragrances to floral arrangements.',
      primaryCta: 'Discover Our Collections',
      secondaryCta: 'Order via WhatsApp',
      photoCaptionPrimary: 'Royal Wedding & Engagement Presentations',
      photoCaptionSecondary: 'Collector Fragrances & Luxury Gift Boxes',
    },
    collections: {
      eyebrow: 'Curated Collections',
      title: 'Thoughtful Gift Suites for Every Moment',
      subtitle: 'Authentic creations photographed directly at Qasr Al-Hadaya in Jijel, prepared with refined luxury presentation.',
      exploreButton: 'Explore Collection',
      allTab: 'All Gifts',
    },
    products: {
      eyebrow: 'Product Showcase',
      title: 'QASR AL-HADAYA Creations',
      subtitle: 'Browse authentic arrangements from our boutique, inspect every detail, and place your order directly on WhatsApp.',
      searchPlaceholder: 'Search gifts or occasions...',
      clearFilters: 'Show All',
      emptyState: 'No gifts match your current filter.',
      priceOnRequest: 'Price upon request',
      currencySuffix: 'DZD',
      viewProduct: 'View Product',
      orderWhatsapp: 'Order via WhatsApp',
      variationsLabel: 'Available Options',
      includedLabel: 'Arrangement Details',
      closeModal: 'Close',
      availableLabel: 'Availability & Notes',
      customizeHint: 'Customize store details & prices',
    },
    occasions: {
      eyebrow: 'Celebrate With Grace',
      title: 'Make Every Moment Special',
      subtitle: 'Curated presentations crafted for weddings, engagements, birthdays, romantic milestones, and Eid celebrations.',
      ctaLabel: 'Browse Occasion',
      inquireLabel: 'Inquire on WhatsApp',
    },
    presentation: {
      eyebrow: 'Signature Presentation',
      title: 'Beautifully Presented. Thoughtfully Chosen.',
      subtitle: 'At Qasr Al-Hadaya, every gift arrives as an experience: velvet keepsake boxes, crystal-clear acrylic cases, satin ribbons, and lush floral accents.',
      points: [
        {
          title: 'Velvet & Clear Acrylic Cases',
          description: 'Structured keepsake boxes and transparent display drawers that frame every detail.',
        },
        {
          title: 'Satin Ribbons & Floral Styling',
          description: 'Delicate ribbon bows, rose petals, and baby’s breath accents finished by hand.',
        },
        {
          title: 'Occasion-Ready Composition',
          description: 'Arrangements tailored for engagements, bridal trousseaus, birthdays, and thoughtful surprises.',
        },
      ],
    },
    about: {
      eyebrow: 'Our Boutique in Jijel',
      title: 'Welcome to QASR AL-HADAYA',
      defaultStory: 'At Qasr Al-Hadaya, we believe that every gift carries a special meaning. Discover beautiful gifts, elegant details, and thoughtful surprises designed to make your most important moments unforgettable.',
      locationLabel: 'Jijel, Algeria',
      orderCta: 'Message Us on WhatsApp',
    },
    gallery: {
      eyebrow: 'Boutique Gallery',
      title: 'Authentic Creations & Packaging',
      subtitle: 'Explore real photographs of our gift boxes, perfume suites, bridal arrangements, and floral bouquets.',
      previous: 'Previous image',
      next: 'Next image',
      close: 'Close gallery',
      inquireGift: 'Inquire About This Gift',
      counterSeparator: '/',
    },
    orderModal: {
      title: 'Order via WhatsApp',
      subtitle: 'Complete your details below to prepare a clean WhatsApp order message for QASR AL-HADAYA.',
      productLabel: 'Selected Gift',
      variationLabel: 'Preferred Option / Style',
      noVariation: 'Standard presentation as pictured',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 0550 00 00 00',
      fulfillmentLabel: 'Delivery or Pickup',
      deliveryOption: 'Delivery (Jijel)',
      pickupOption: 'In-store Pickup (Jijel)',
      addressLabel: 'Delivery Address',
      addressPlaceholder: 'Neighborhood, Municipality, Jijel',
      giftMessageLabel: 'Personal Gift Message (Optional)',
      giftMessagePlaceholder: 'Add a note to accompany your gift...',
      previewLabel: 'WhatsApp Message Preview',
      sendButton: 'Send Order via WhatsApp',
      copyButton: 'Copy Order Message',
      copiedButton: 'Message Copied',
      missingWhatsappTitle: 'Boutique WhatsApp Number Not Yet Set',
      missingWhatsappBody: 'Enter the verified shop WhatsApp number in Store Settings to open chat directly, or copy your prepared order message below.',
      configureWhatsappAction: 'Set WhatsApp Number',
      validation: {
        nameRequired: 'Please enter your full name.',
        phoneRequired: 'Please enter your phone number.',
        addressRequired: 'Please enter a delivery address.',
      },
    },
    settingsModal: {
      openButton: 'Customize Store Info & Prices',
      title: 'Store Information & Catalog Editor',
      subtitle: 'Set your verified WhatsApp number, social links, Jijel shop address, and individual product prices.',
      whatsappLabel: 'Verified WhatsApp Number (with country code)',
      whatsappPlaceholder: 'e.g. +213 555 12 34 56',
      whatsappHelp: 'Used to launch direct customer order messages via WhatsApp.',
      instagramLabel: 'Instagram Handle',
      facebookLabel: 'Facebook Page',
      addressLabel: 'Jijel Boutique Address',
      storyLabel: 'Brand Description',
      productsSectionTitle: 'Editable Product Prices & Details',
      pricePlaceholder: 'Price (DZD) — leave blank for "Price upon request"',
      variationsPlaceholder: 'Variations (comma-separated)',
      availabilityPlaceholder: 'Availability note (e.g. Made to order)',
      saveButton: 'Save Changes',
      resetButton: 'Reset Defaults',
      savedMessage: 'Store updates saved locally.',
      closeButton: 'Close',
    },
    footer: {
      tagline: 'Luxury gift boutique and bespoke occasion presentations in Jijel, Algeria.',
      navigationHeading: 'Navigation',
      contactHeading: 'Boutique Contact',
      socialHeading: 'Social Channels',
      whatsappLabel: 'WhatsApp',
      whatsappNotSet: 'Set in Store Settings',
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
      socialNotSet: 'Not configured',
      locationValue: 'Jijel, Algeria',
      copyright: '© QASR AL-HADAYA — قصر الهدايا. All rights reserved.',
    },
  },
};
