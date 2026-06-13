import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Category } from '../../types';
import * as Icons from 'lucide-react';

interface CategoriesSectionProps {
  categories: Category[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen: Icons.BookOpen,
  BookMarked: Icons.BookMarked,
  Rocket: Icons.Rocket,
  Search: Icons.Search,
  Heart: Icons.Heart,
  User: Icons.User,
  Lightbulb: Icons.Lightbulb,
  Clock: Icons.Clock,
};

const categoryColors = [
  'from-primary-400 to-primary-600',
  'from-blue-400 to-blue-600',
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-rose-400 to-rose-600',
  'from-violet-400 to-violet-600',
  'from-cyan-400 to-cyan-600',
  'from-orange-400 to-orange-600',
];

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
            Parcourir par Catégorie
          </h2>
          <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            Explorez notre collection diversifiée organisée par genre.
            Trouvez votre prochaine lecture préférée dans la catégorie de votre choix.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.slice(0, 8).map((category, index) => {
            const IconComponent = iconMap[category.icon] || Icons.BookOpen;
            const colorClass = categoryColors[index % categoryColors.length];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/produits?categorie=${category.slug}`}
                  className="group block p-6 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-100 dark:border-dark-700 hover:shadow-lg transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClass} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-dark-900 dark:text-white mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400">
                    {category.bookCount} livres
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/produits"
            className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            Voir toutes les catégories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
