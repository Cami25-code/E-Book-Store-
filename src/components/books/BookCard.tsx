import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import { Book } from '../../types';
import { Button } from '../ui';
import { formatPrice } from '../../utils/format';

interface BookCardProps {
  book: Book;
  index?: number;
  isFavorite?: boolean;
  onToggleFavorite?: (bookId: string) => void;
}

export function BookCard({ book, index = 0, isFavorite, onToggleFavorite }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-sm border border-dark-100 dark:border-dark-700 hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/livres/${book.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {book.bestseller && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
              Best-seller
            </div>
          )}

          {book.originalPrice && (
            <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
              -{Math.round((1 - book.price / book.originalPrice) * 100)}%
            </div>
          )}

          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="sm" fullWidth icon={<ShoppingBag className="w-4 h-4" />}>
              Voir les détails
            </Button>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-primary-500 font-medium mb-1">{book.category}</p>
            <Link to={`/livres/${book.id}`}>
              <h3 className="font-semibold text-dark-900 dark:text-white hover:text-primary-500 transition-colors line-clamp-2">
                {book.title}
              </h3>
            </Link>
            <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{book.author}</p>
          </div>
          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleFavorite(book.id);
              }}
              className="p-2 rounded-full hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-dark-400'
                }`}
              />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 mt-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-dark-900 dark:text-white">
            {book.rating}
          </span>
          <span className="text-sm text-dark-500 dark:text-dark-400">
            ({book.reviewCount} avis)
          </span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg font-bold text-dark-900 dark:text-white">
            {formatPrice(book.price)}
          </span>
          {book.originalPrice && (
            <span className="text-sm text-dark-400 line-through">
              {formatPrice(book.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
