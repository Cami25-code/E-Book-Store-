import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SortAsc, Grid, List } from 'lucide-react';
import { books, categories, priceRanges } from '../data/mockData';
import { BookCard, SearchBar, Pagination, Button } from '../components';
import { PageLoader } from '../components/ui';
import { formatPrice } from '../utils/format';

const BOOKS_PER_PAGE = 8;

type SortOption = 'popular' | 'price-low' | 'price-high' | 'rating';
type ViewMode = 'grid' | 'list';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('categorie') || '');
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cat = searchParams.get('categorie');
    if (cat) setCategory(cat);
  }, [searchParams]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (search) {
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((book) => book.category === categories.find((c) => c.slug === category)?.name);
    }

    const selectedRange = priceRanges[priceRange];
    if (selectedRange.max !== Infinity) {
      result = result.filter((book) => book.price >= selectedRange.min && book.price < selectedRange.max);
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    }

    return result;
  }, [search, category, priceRange, sortBy]);

  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * BOOKS_PER_PAGE,
    currentPage * BOOKS_PER_PAGE
  );

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setCurrentPage(1);
    if (newCategory) {
      setSearchParams({ categorie: newCategory });
    } else {
      setSearchParams({});
    }
  };

  if (!isLoaded) return <PageLoader />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-24 pb-16 bg-white dark:bg-dark-900"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
            Explorez notre collection
          </h1>
          <p className="text-dark-600 dark:text-dark-400">
            Découvrez des milliers d'ebooks dans tous les genres
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="font-semibold text-dark-900 dark:text-white mb-3">
                  Recherche
                </h3>
                <SearchBar value={search} onChange={(v) => { setSearch(v); setCurrentPage(1); }} placeholder="Rechercher un livre..." />
              </div>

              <div>
                <h3 className="font-semibold text-dark-900 dark:text-white mb-3">
                  Catégories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleCategoryChange('')}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      category === ''
                        ? 'bg-primary-500 text-white'
                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    Toutes les catégories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.slug)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        category === cat.slug
                          ? 'bg-primary-500 text-white'
                          : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-dark-900 dark:text-white mb-3">
                  Gamme de prix
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <button
                      key={range.label}
                      onClick={() => { setPriceRange(index); setCurrentPage(1); }}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        priceRange === index
                          ? 'bg-primary-500 text-white'
                          : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<Filter className="w-4 h-4" />}
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  Filtres
                </Button>
                <span className="text-sm text-dark-500 dark:text-dark-400">
                  {filteredBooks.length} livres trouvés
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <SortAsc className="w-4 h-4 text-dark-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="text-sm bg-transparent border border-dark-200 dark:border-dark-700 rounded-lg px-3 py-2 text-dark-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  >
                    <option value="popular">Plus populaires</option>
                    <option value="price-low">Prix : Croissant</option>
                    <option value="price-high">Prix : Décroissant</option>
                    <option value="rating">Mieux notés</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'grid'
                        ? 'bg-primary-500 text-white'
                        : 'text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'list'
                        ? 'bg-primary-500 text-white'
                        : 'text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {paginatedBooks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-dark-600 dark:text-dark-400 mb-4">
                  Aucun livre ne correspond à vos critères.
                </p>
                <Button
                  onClick={() => {
                    setSearch('');
                    setCategory('');
                    setPriceRange(0);
                    setSearchParams({});
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </motion.div>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                      : 'space-y-4'
                  }
                >
                  {paginatedBooks.map((book, index) => (
                    <BookCard key={book.id} book={book} index={index} />
                  ))}
                </div>

                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
