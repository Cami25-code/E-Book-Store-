import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Book } from '../../types';
import { BookCard } from '../books';
import { Button } from '../ui';
import { ArrowRight } from 'lucide-react';

interface BestSellersSectionProps {
  books: Book[];
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
}

export function BestSellersSection({
  books,
  title = 'Best-sellers',
  subtitle = 'Découvrez les livres les plus appréciés par nos lecteurs',
  showViewAll = true,
}: BestSellersSectionProps) {
  return (
    <section className="section-padding bg-dark-50 dark:bg-dark-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-2">
              {title}
            </h2>
            <p className="text-dark-600 dark:text-dark-400">{subtitle}</p>
          </div>
          {showViewAll && (
            <Link to="/produits">
              <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Voir tous les livres
              </Button>
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.slice(0, 4).map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
