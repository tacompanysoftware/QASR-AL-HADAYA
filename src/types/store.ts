export type Language = 'ar' | 'fr' | 'en';

export type CollectionId =
  | 'all'
  | 'luxury-boxes'
  | 'perfumes'
  | 'wedding'
  | 'romantic'
  | 'birthday';

export type OccasionId =
  | 'wedding'
  | 'birthday'
  | 'romantic'
  | 'eid'
  | 'celebrations';

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface ProductItem {
  id: string;
  image: string;
  collectionIds: Exclude<CollectionId, 'all'>[];
  occasionIds: OccasionId[];
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  includedItems: {
    ar: string[];
    fr: string[];
    en: string[];
  };
  variations: {
    ar: string[];
    fr: string[];
    en: string[];
  };
  defaultPriceDzd: string | null;
}

export interface CollectionInfo {
  id: Exclude<CollectionId, 'all'>;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface OccasionInfo {
  id: OccasionId;
  targetCollection: Exclude<CollectionId, 'all'>;
  image: string;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: LocalizedText;
  caption: LocalizedText;
  linkedProductId?: string;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface OrderFormData {
  productId: string;
  variation: string;
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentType;
  deliveryAddress: string;
  giftMessage: string;
}

export interface OrderFormErrors {
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
}

export interface ProductOverride {
  priceDzd?: string;
  variationsText?: string;
  availabilityNote?: string;
}

export interface StoreSettings {
  whatsappNumber: string;
  instagramHandle: string;
  facebookPage: string;
  address: LocalizedText;
  aboutStory: LocalizedText;
  productOverrides: Record<string, ProductOverride>;
}
