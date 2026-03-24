"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';

const assetMap = {
  "hero-croissant": "http://img.b2bpic.net/free-photo/high-angle-croissants-chopper_23-2148288059.jpg",  "testimonial-1": "http://img.b2bpic.net/free-photo/girl-with-cheesecake_1303-3945.jpg",  "testimonial-2": "http://img.b2bpic.net/free-photo/hungry-businessman-having-croissant-while-reading-email-laptop-cafe_637285-3531.jpg",  "testimonial-3": "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269174.jpg",  "testimonial-4": "http://img.b2bpic.net/free-photo/young-beautiful-girl-sitting-cafe_176420-5900.jpg",  "product-bread-loaf": "http://img.b2bpic.net/free-photo/rye-bread-cutting-board_23-2147852049.jpg",  "product-croissants": "http://img.b2bpic.net/free-photo/sandwich-walnuts-avocado_23-2147717714.jpg",  "product-pizza-slice": "http://img.b2bpic.net/free-photo/top-cheese-pizza-with-spices-sliced-wooden-table_140725-12320.jpg",  "product-coffee-cup": "http://img.b2bpic.net/free-photo/high-angle-jug-with-coffee-scale-coffee-shop_23-2148824374.jpg",  "product-snack-tortilla": "http://img.b2bpic.net/free-photo/delicious-ingredients-keto-diet_23-2149259437.jpg",  "bakery-interior-cozy": "http://img.b2bpic.net/free-photo/singe-dish-table_23-2147681075.jpg",  "bakery-exterior-map": "http://img.b2bpic.net/free-photo/cafe-canopy-window-paris_1147-462.jpg",  "footer-bakery": "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-holding-baked-croissant-cake-stand_23-2148027952.jpg"
};

function getAssetUrl(id) {
  return assetMap[id] || "";
}

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="largeSmallSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="PEKÁREŇ ORION BALKÁN"
          navItems={[
            { name: "Ponuka", id: "products", href: "#products" },
            { name: "Recenzie", id: "testimonials", href: "#testimonials" },
            { name: "Prečo my", id: "why-us", href: "#why-us" },
            { name: "Kontakt", id: "contact", href: "#contact" }
          ]}
          button={{ text: "Navštíviť nás dnes", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Remeselná pekáreň, ktorú si zamiluješ na prvé sústo"
          description="Čerstvé pečivo, poctivý chlieb, plnené croissanty a pizza – každý deň, celý deň."
          buttons={[
            { text: "Zobraziť ponuku", href: "#products" },
            { text: "Navštíviť nás dnes", href: "#contact" }
          ]}
          imageSrc={getAssetUrl("hero-croissant")}
          imageAlt="Luxurious croissant with filling, coffee, and sliced bread."
          mediaAnimation="slide-up"
          background={{ variant: "plain" }}
          imagePosition="right"
          fixedMediaHeight={true}
          ariaLabel="Hero section introducing Pekáreň Orion Balkán"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Zákazníci sa k nám vracajú. Denne."
          description="Pretože čerstvosť a kvalita sú pre nás prioritou."
          testimonials={[
            { id: "1", name: "Jana K.", date: "2024-05-15", title: "Neodolateľná čerstvosť!", quote: "Croissanty sa rozpadnú pri zahryznutí – brutálne čerstvé. Bezkonkurenčná chuť!", tag: "Pečivo", avatarSrc: getAssetUrl("testimonial-1"), avatarAlt: "Jana K. avatar" },
            { id: "2", name: "Marek P.", date: "2024-05-10", title: "Chlieb, ktorý vydrží!", quote: "Chlieb vydrží mäkký aj niekoľko dní. To sa dnes len tak nevidí. Skutočná kvalita.", tag: "Chlieb", avatarSrc: getAssetUrl("testimonial-2"), avatarAlt: "Marek P. avatar" },
            { id: "3", name: "Zuzana H.", date: "2024-05-08", title: "Perfektný zážitok!", quote: "Obsluha milá, káva výborná, bez čakania. Ranné zastavenie je radosť.", tag: "Služby", avatarSrc: getAssetUrl("testimonial-3"), avatarAlt: "Zuzana H. avatar" },
            { id: "4", name: "Peter D.", date: "2024-05-03", title: "Moja denná dávka šťastia!", quote: "Vždy čerstvé, vždy chutné. Odporúčam každému, kto hľadá skutočný zážitok z pekárne.", tag: "Celkový dojem", avatarSrc: getAssetUrl("testimonial-4"), avatarAlt: "Peter D. avatar" }
          ]}
          buttons={[{ text: "Príď ochutnať rozdiel", href: "#contact" }]} 
          textboxLayout="default"
          ariaLabel="Customer testimonials section"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Naša Ponuka"
          description="Od poctivého chleba a plnených croissantov až po rýchlu pizzu a lahodnú kávu. Objavte bohatstvo balkánskych chutí a moderného pečiva."
          products={[
            { id: "1", name: "Poctivý Chlieb", price: "od €2.50", imageSrc: getAssetUrl("product-bread-loaf"), imageAlt: "Artisanal sourdough bread loaf" },
            { id: "2", name: "Plnené Croissanty", price: "od €1.80", imageSrc: getAssetUrl("product-croissants"), imageAlt: "Assortment of filled croissants" },
            { id: "3", name: "Čerstvá Pizza", price: "od €3.90", imageSrc: getAssetUrl("product-pizza-slice"), imageAlt: "Delicious hot pizza slice" },
            { id: "4", name: "Výborná Káva", price: "od €1.50", imageSrc: getAssetUrl("product-coffee-cup"), imageAlt: "Perfect cup of gourmet coffee" },
            { id: "5", name: "Rýchle Snacky", price: "od €2.20", imageSrc: getAssetUrl("product-snack-tortilla"), imageAlt: "Savory tortilla wrap snack" }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          ariaLabel="Product offerings section"
        />
      </div>

      <div id="why-us" data-section="why-us">
        <TextAbout
          title="Prečo si zákazníci vyberajú práve nás?"
          description="V Pekárni Orion Balkán dbáme na čerstvosť, ktorá vydrží aj na druhý deň, a ponúkame veľký výber produktov počas celého dňa. Garantujeme rýchle vybavenie bez čakania, príjemnú atmosféru na posedenie pri výbornej káve a kvalitu, ktorá prekonáva akúkoľvek konkurenciu. Nie je to len pečivo, je to zážitok, ktorý vás prinúti vracať sa každý deň."
          useInvertedBackground={false}
          ariaLabel="Why choose us section"
        />
      </div>

      <div id="atmosphere-cta" data-section="atmosphere-cta">
        <FeatureCardSix
          title="Nie je to len pečivo. Je to zážitok."
          description="Sme miesto, kde si sadneš, dáš si kávu a na chvíľu vypneš. Zastav sa ešte dnes. Čerstvé pečivo čaká. A zajtra už nemusí."
          features={[
            { id: 1, title: "Vaša oáza pokoja", description: "Nájdite si chvíľu pre seba v našej mini-kaviarni a uniknite z každodenného zhonu.", imageSrc: getAssetUrl("bakery-interior-cozy"), imageAlt: "Cozy bakery interior with seating area" }
          ]}
          buttons={[{ text: "Prísť teraz", href: "#contact" }]} 
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Atmosphere and call to action section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Navštívte nás"
          description="Otváracie hodiny:\npondelok-piatok: 5:00-21:00\nsobota-nedeľa: 6:00-20:00\n\nPlatba kartou ✔\nMožnosť posedenia ✔\nPripravovaná bezbariérovosť ✔\n\nAdresa: Generála Svobodu 7710/4, 911 08 Trenčín-Sídlisko Juh\nTelefón: 0951674149\nInstagram: @orionbalkanpek"
          inputs={[
            { name: "name", type: "text", placeholder: "Vaše meno", required: true },
            { name: "email", type: "email", placeholder: "Váš email", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Vaša správa", rows: 4, required: false }}
          buttonText="Odoslať správu"
          imageSrc={getAssetUrl("bakery-exterior-map")}
          imageAlt="Exterior of Pekáreň Orion Balkán with map location"
          mediaAnimation="slide-up"
          mediaPosition="right"
          useInvertedBackground={false}
          ariaLabel="Contact information and form section"
        />
      </div>

      <div id="footer" data-section="footer"></div>
    </ThemeProvider>
  );
}