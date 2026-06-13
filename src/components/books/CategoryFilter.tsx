import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '../../types';
import * as Icons from 'lucide-react';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (categorySlug: string) => void;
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

export function CategoryFilter({ categories, selectedCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('')}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          selectedCategory === ''
            ? 'bg-primary-500 text-white'
            : 'bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
        }`}
      >
        All
      </motion.button>
      {categories.map((category) => {
        const IconComponent = iconMap[category.icon] || Icons.BookOpen;
        return (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(category.slug)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category.slug
                ? 'bg-primary-500 text-white'
                : 'bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
            }`}
          >
            <IconComponent className="w-4 h-4" />
            {category.name}
          </motion.button>
        );
      })}
    </div>
  );
}
