import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OccasionsSection } from './components/OccasionsSection';
import { PresentationSection } from './components/PresentationSection';
import { ProductModal } from './components/ProductModal';
import { ProductShowcase } from './components/ProductShowcase';
import { StoreSettingsModal } from './components/StoreSettingsModal';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { PRODUCTS } from './data/catalog';
import { TRANSLATIONS } from './data/translations';
import type {
  CollectionId,
  GalleryItem,
  Language,
  OccasionInfo,
  ProductItem,
  StoreSettings,
} from './types/store';
import {
  filterProducts,
  loadStoredSettings,
  saveStoredSettings,
} from './utils/storeLogic';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activeCollection, setActiveCollection] = useState<CollectionId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState<StoreSettings>(() =>
    loadStoredSettings()
  );

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [orderModalState, setOrderModalState] = useState<{
    isOpen: boolean;
    productId: string;
    variation: string;
    note: string;
  }>({
    isOpen: false,
    productId: PRODUCTS[0]!.id,
    variation: '',
    note: '',
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTS, activeCollection, searchQuery, lang),
    [activeCollection, searchQuery, lang]
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCollection = (collectionId: CollectionId) => {
    setActiveCollection(collectionId);
    scrollToSection('products');
  };

  const handleOpenOrderModal = (
    product?: ProductItem,
    variation = '',
    note = ''
  ) => {
    const target = product ?? PRODUCTS[0]!;
    setOrderModalState({
      isOpen: true,
      productId: target.id,
      variation,
      note,
    });
  };

  const handleInquireOccasion = (occasion: OccasionInfo) => {
    const matchingProduct =
      PRODUCTS.find((p) => p.occasionIds.includes(occasion.id)) ?? PRODUCTS[0]!;
    handleOpenOrderModal(matchingProduct, '', occasion.title[lang]);
  };

  const handleInquireGalleryItem = (item: GalleryItem) => {
    const linked = item.linkedProductId
      ? PRODUCTS.find((p) => p.id === item.linkedProductId)
      : PRODUCTS[0];
    handleOpenOrderModal(linked ?? PRODUCTS[0]!, '', item.caption[lang]);
  };

  const handleSaveSettings = (next: StoreSettings) => {
    setSettings(next);
    saveStoredSettings(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#151719]">
      <Navbar
        lang={lang}
        onChangeLanguage={setLang}
        t={t}
        onShopClick={() => scrollToSection('products')}
      />

      <main className="flex-1">
        <HeroSection
          t={t}
          onExploreCollections={() => scrollToSection('collections')}
          onOrderViaWhatsApp={() => handleOpenOrderModal()}
        />

        <CollectionsSection
          lang={lang}
          t={t}
          onSelectCollection={handleSelectCollection}
        />

        <ProductShowcase
          lang={lang}
          t={t}
          products={filteredProducts}
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          settings={settings}
          onViewProduct={setSelectedProduct}
          onOrderProduct={(product, variation) =>
            handleOpenOrderModal(product, variation)
          }
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <OccasionsSection
          lang={lang}
          t={t}
          onSelectOccasionCollection={handleSelectCollection}
          onInquireOccasion={handleInquireOccasion}
        />

        <PresentationSection t={t} />

        <AboutSection
          lang={lang}
          t={t}
          settings={settings}
          onContactWhatsApp={() => handleOpenOrderModal()}
        />

        <GallerySection
          lang={lang}
          t={t}
          onInquireGalleryItem={handleInquireGalleryItem}
        />
      </main>

      <Footer
        lang={lang}
        t={t}
        settings={settings}
        onOpenOrderModal={() => handleOpenOrderModal()}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        t={t}
        settings={settings}
        onClose={() => setSelectedProduct(null)}
        onOrderViaWhatsApp={(product, variation) =>
          handleOpenOrderModal(product, variation)
        }
      />

      <WhatsAppOrderModal
        isOpen={orderModalState.isOpen}
        initialProductId={orderModalState.productId}
        initialVariation={orderModalState.variation}
        initialNote={orderModalState.note}
        lang={lang}
        t={t}
        settings={settings}
        onClose={() =>
          setOrderModalState((prev) => ({ ...prev, isOpen: false }))
        }
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <StoreSettingsModal
        isOpen={settingsOpen}
        lang={lang}
        t={t}
        settings={settings}
        onSave={handleSaveSettings}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
