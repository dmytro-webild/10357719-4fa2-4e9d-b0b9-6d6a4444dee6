"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Crop, Flame, Palette, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="medium"
        background="floatingGradient"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="U.S.A PIZZA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "radial-gradient",
      }}
      title="U.S.A PIZZA: Where Every Slice is a Statement"
      description="Experience the ultimate fusion of urban cool and gourmet indulgence. Bold flavors, rich melted cheese, and a vibe that's undeniably elite."
      buttons={[
        {
          text: "Explore Menu",
          href: "#menu",
        },
        {
          text: "Order Now",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/neapolitan-spicy-pizza-with-ham-cheese-arugula-basil-tomatoes-pepperoni-pepper-sprayed-with-cheese_78826-2234.jpg"
      imageAlt="Slow-motion cheese pull on a gourmet U.S.A PIZZA slice"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="The Elite Slice of Urban Indulgence"
      description="U.S.A PIZZA isn't just food; it's a lifestyle. Born from the vibrant energy of American streets and perfected with culinary artistry, we craft unforgettable pizza experiences. Join the crowd at our late-night elite hangout, where style meets comfort and every bite is a celebration of flavor."
      metrics={[
        {
          value: "20+",
          title: "Signature Pizzas",
        },
        {
          value: "100%",
          title: "Quality Ingredients",
        },
        {
          value: "Est. 2023",
          title: "Premium Experience",
        },
      ]}
      tag="Our Story"
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-woman-standing-talking-phone_23-2148415924.jpg"
      imageAlt="Young, stylish crowd enjoying pizza in a dimly lit, upscale urban restaurant"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Rich Melted Cheese",
          description: "A generous blend of premium cheeses, perfectly melted to achieve that irresistible, glossy texture and a flawless cheese pull every time.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/margarita-pizza-eggs-table_140725-3060.jpg",
            imageAlt: "Close-up of rich, melted cheese on a pizza",
          },
          items: [
            {
              icon: Cheese,
              text: "Gourmet Blend",
            },
            {
              icon: Sparkles,
              text: "Glossy Perfection",
            },
          ],
          reverse: false,
        },
        {
          id: "2",
          title: "Perfectly Baked Crust",
          description: "Crispy on the outside, soft on the inside. Our artisanal crust is baked to golden perfection, offering the ideal balance of chewiness and crunch.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/front-view-fresh-bread-baked-tasty-food-dough-bread-bun_140725-26105.jpg",
            imageAlt: "Close-up of a perfectly baked, golden pizza crust",
          },
          items: [
            {
              icon: Flame,
              text: "Stone-Baked",
            },
            {
              icon: Crop,
              text: "Golden Crispy",
            },
          ],
          reverse: true,
        },
        {
          id: "3",
          title: "Bold, Unforgettable Flavors",
          description: "Each pizza is a symphony of flavors, carefully curated with fresh, high-quality ingredients to deliver a taste sensation that lingers long after the last slice.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/view-pizza-dough-with-pepperoni_23-2148601587.jpg",
            imageAlt: "Vibrant, bold-flavored pizza toppings",
          },
          items: [
            {
              icon: ChefHat,
              text: "Culinary Artistry",
            },
            {
              icon: Palette,
              text: "Unique Combinations",
            },
          ],
          reverse: false,
        },
      ]}
      title="Crafted for Unforgettable Moments"
      description="We believe pizza should be an experience. Our dedication to quality ingredients and bold flavors ensures every pizza is a masterpiece, from the first aroma to the last satisfying bite."
      tag="The U.S.A. PIZZA Difference"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "pizza-1",
          brand: "U.S.A PIZZA",
          name: "The Urban Pepperoni",
          price: "$22.00",
          rating: 5,
          reviewCount: "2,130",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-indoors_23-2150901113.jpg?_wi=1",
          imageAlt: "Gourmet pepperoni pizza with glossy cheese",
        },
        {
          id: "pizza-2",
          brand: "U.S.A PIZZA",
          name: "The Grand Supreme",
          price: "$28.00",
          rating: 5,
          reviewCount: "1,875",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-is-cutting-traditional-margarita-pizza-customers-with-special-knife_613910-14078.jpg",
          imageAlt: "Supreme pizza loaded with fresh toppings",
        },
        {
          id: "pizza-3",
          brand: "U.S.A PIZZA",
          name: "The Classic Margherita",
          price: "$20.00",
          rating: 5,
          reviewCount: "1,520",
          imageSrc: "http://img.b2bpic.net/free-photo/small-homemade-pizzas-fresh-with-basil_114579-23234.jpg",
          imageAlt: "Classic Margherita pizza with fresh basil",
        },
        {
          id: "pizza-4",
          brand: "U.S.A PIZZA",
          name: "The Fiery Buffalo",
          price: "$24.00",
          rating: 4.5,
          reviewCount: "980",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-indoors_23-2150901113.jpg?_wi=2",
          imageAlt: "Spicy buffalo chicken pizza",
        },
      ]}
      title="Our Signature Slices"
      description="Discover a menu that redefines pizza. From classic American styles to innovative regional favorites, each pizza is a culinary journey designed to impress."
      tag="Our Menu"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Absolutely Excellent!",
          quote: "This place is excellent! The pizza is so very tasty, and the atmosphere feels like a truly nice restaurant. Definitely my new favorite late-night spot.",
          name: "Sarah J.",
          role: "Food Critic",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-salad-cafe_1303-25277.jpg?_wi=1",
          imageAlt: "Sarah J. customer review",
        },
        {
          id: "2",
          title: "Indulgent & Satisfying",
          quote: "The most indulgent and satisfying pizza I've had in years. The regional variety in their pizza styles is a game-changer. Excellent service!",
          name: "Michael T.",
          role: "Entrepreneur",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-hands-holds-two-burgers-blurred-background_169016-43765.jpg",
          imageAlt: "Michael T. customer review",
        },
        {
          id: "3",
          title: "A True Urban Gem",
          quote: "U.S.A PIZZA is a true urban gem. The food is excellent and the place has such a nice, luxurious vibe. Very tasty, every single time!",
          name: "Emily R.",
          role: "Lifestyle Blogger",
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-gossiping-with-glasses-red-wine-pizzas-showing-images-her-friend-her-social-network-mobile-phone_657921-340.jpg",
          imageAlt: "Emily R. customer review",
        },
        {
          id: "4",
          title: "Unforgettable Flavors",
          quote: "I appreciate the regional variety – each pizza tells a story. The flavors are bold and unforgettable. A very tasty and excellent experience overall.",
          name: "David K.",
          role: "Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-colleagues-eating-noodles-break_23-2149390520.jpg",
          imageAlt: "David K. customer review",
        },
        {
          id: "5",
          title: "Best Pizza in Town!",
          quote: "Hands down, the best pizza in town! Very tasty, excellent quality, and the restaurant is just so nice. It's a must-visit.",
          name: "Jessica L.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-salad-cafe_1303-25277.jpg?_wi=2",
          imageAlt: "Jessica L. customer review",
        },
      ]}
      title="What Our Elite Guests Say"
      description="Hear from those who've tasted the U.S.A PIZZA experience. Their words speak volumes about our commitment to flavor, atmosphere, and unforgettable indulgence."
      tag="Customer Raves"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Join the Elite"
      title="Experience U.S.A. PIZZA"
      description="Ready for an unforgettable pizza experience? Visit us at our elite late-night hangout, or drop us a line for reservations and inquiries. We're always here to serve the finest slices."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-miami-bayside-marketplace-scene_23-2151599600.jpg"
      imageAlt="U.S.A PIZZA neon sign glowing at night in an urban setting"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Your Email Address"
      buttonText="Get Updates"
      termsText="By clicking Get Updates you're confirming that you agree with our Terms and Conditions."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/blur-pattaya-city_1203-2862.jpg"
      imageAlt="Stylized urban city night lights"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Cookie Policy",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
            {
              label: "Twitter",
              href: "https://twitter.com",
            },
          ],
        },
      ]}
      logoText="U.S.A PIZZA"
      copyrightText="© 2024 U.S.A PIZZA. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
