import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingBag,
  Share2,
  ArrowLeft,
  BookOpen,
  Calendar,
} from 'lucide-react';
import { books, reviews } from '../data/mockData';
import { BookCard, Button, PageLoader } from '../components';
import { formatPrice } from '../utils/format';

export function BookDetailsPage() {
  const { id } = useParams();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const book = books.find((b) => b.id === id);
  const bookReviews = reviews.filter((r) => r.bookId === id);
  const similarBooks = books.filter((b) => b.id !== id && b.category === book?.category).slice(0, 4);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) return <PageLoader />;

  if (!book) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white mb-4">
            Livre introuvable
          </h1>
          <Link to="/produits">
            <Button>Parcourir tous les livres</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-24 pb-16 bg-white dark:bg-dark-900"
    >
      <div className="container-custom">
        <Link
          to="/produits"
          className="inline-flex items-center gap-2 text-dark-600 dark:text-dark-400 hover:text-primary-500 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux produits
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                {book.bestseller && (
                  <div className="absolute top-4 left-4 px-4 py-1 bg-primary-500 text-white text-sm font-semibold rounded-full">
                    Best-seller
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium rounded-full mb-4">
                {book.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-3">
                {book.title}
              </h1>
              <p className="text-lg text-dark-600 dark:text-dark-400">
                par{' '}
                <span className="text-primary-500 font-medium">{book.author}</span>
              </p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(book.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-dark-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-medium text-dark-900 dark:text-white">
                {book.rating}
              </span>
              <span className="text-dark-500 dark:text-dark-400">
                ({book.reviewCount} avis)
              </span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                <BookOpen className="w-4 h-4" />
                <span>{book.pages} pages</span>
              </div>
              <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                <Calendar className="w-4 h-4" />
                <span>Paru le {new Date(book.publishedDate).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>

            <p className="text-dark-700 dark:text-dark-300 leading-relaxed mb-8">
              {book.description}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <div className="text-3xl font-bold text-dark-900 dark:text-white">
                {formatPrice(book.price)}
              </div>
              {book.originalPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-lg text-dark-400 line-through">
                    {formatPrice(book.originalPrice)}
                  </span>
                  <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium rounded-full">
                    Économie de {formatPrice(book.originalPrice - book.price)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button size="lg" icon={<ShoppingBag className="w-5 h-5" />}>
                Ajouter au panier
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />}
                onClick={() => setIsFavorite(!isFavorite)}
              >
                {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              </Button>
              <Button variant="ghost" size="lg" icon={<Share2 className="w-5 h-5" />}>
                Partager
              </Button>
            </div>

            <div className="border-t border-dark-100 dark:border-dark-700 pt-8">
              <h2 className="text-xl font-semibold text-dark-900 dark:text-white mb-6">
                Avis des clients
              </h2>

              {bookReviews.length > 0 ? (
                <div className="space-y-6">
                  {bookReviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-6 rounded-xl bg-dark-50 dark:bg-dark-800"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <img
                          src={review.userAvatar}
                          alt={review.userName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-dark-900 dark:text-white">
                            {review.userName}
                          </p>
                          <div className="flex items-center gap-2">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-dark-600 dark:text-dark-400">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-dark-500 dark:text-dark-400">
                  Aucun avis pour le moment. Soyez le premier à donner votre avis !
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {similarBooks.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-8">
              Livres similaires qui pourraient vous plaire
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarBooks.map((b, index) => (
                <BookCard key={b.id} book={b} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
