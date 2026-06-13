import React from 'react';
import { motion } from 'framer-motion';
import {
  HeroSection,
  CategoriesSection,
  BestSellersSection,
  WhyChooseUsSection,
  TestimonialsSection,
  NewsletterSection,
} from '../components/home';
import { categories, books, testimonials } from '../data/mockData';

export function HomePage() {
  const bestSellers = books.filter((book) => book.bestseller);
  const featuredBooks = books.filter((book) => book.featured);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <HeroSection />

      <CategoriesSection categories={categories} />

      <BestSellersSection books={bestSellers} />

      <BestSellersSection
        books={featuredBooks}
        title="Recommandés pour vous"
        subtitle="Sélections personnalisées basées sur les tendances et les favoris des lecteurs"
      />

      <WhyChooseUsSection />

      <TestimonialsSection testimonials={testimonials} />

      <NewsletterSection />
    </motion.div>
  );
}
