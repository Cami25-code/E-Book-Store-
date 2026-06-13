import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Award, TrendingUp } from 'lucide-react';
import { Button } from '../ui';

const stats = [
  { icon: BookOpen, value: '50 000+', label: 'eBooks disponibles' },
  { icon: Users, value: '100 000+', label: 'Lecteurs satisfaits' },
  { icon: Award, value: '500+', label: 'Auteurs de renom' },
  { icon: TrendingUp, value: '4.9', label: 'Note moyenne' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-beige-50 via-white to-primary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
      <div className="absolute inset-0 opacity-30 dark:opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-beige-300 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
              </span>
              Nouvelles parutions chaque semaine
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-dark-900 dark:text-white leading-tight mb-6">
              Découvrez Votre Prochaine
              <span className="block text-gradient">Aventure Littéraire</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-600 dark:text-dark-300 mb-8 max-w-xl">
              Explorez notre collection curatée d'eBooks. Des bestsellers aux pépites cachées,
              trouvez votre lecture idéale et embarquez pour des voyages inoubliables.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/produits">
                <Button size="lg" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                  Explorer la Collection
                </Button>
              </Link>
              <Link to="/a-propos">
                <Button variant="outline" size="lg">
                  En savoir plus
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary-500" />
                  <div className="text-2xl font-bold text-dark-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-[500px] h-[600px] mx-auto">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 left-10 w-48 h-64 rounded-lg shadow-2xl overflow-hidden transform -rotate-6"
              >
                <img
                  src="https://images.pexels.com/photos/3765335/pexels-photo-3765335.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Couverture de livre"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-20 left-40 w-48 h-64 rounded-lg shadow-2xl overflow-hidden z-10"
              >
                <img
                  src="https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Couverture de livre"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-40 left-72 w-48 h-64 rounded-lg shadow-2xl overflow-hidden transform rotate-6"
              >
                <img
                  src="https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Couverture de livre"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-dark-300 dark:border-dark-600 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-dark-400 dark:bg-dark-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
