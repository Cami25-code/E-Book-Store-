import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Shield, Headphones, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Vaste sélection',
    description: 'Plus de 50 000 ebooks dans tous les genres et catégories',
  },
  {
    icon: Download,
    title: 'Téléchargement instantané',
    description: 'Accès immédiat à vos livres après l\'achat',
  },
  {
    icon: Shield,
    title: 'Paiements sécurisés',
    description: 'Vos données et transactions sont entièrement protégées',
  },
  {
    icon: Headphones,
    title: 'Support 24/7',
    description: 'Notre équipe est disponible en permanence pour vous aider',
  },
  {
    icon: Clock,
    title: 'Accès à vie',
    description: 'Lisez vos livres à tout moment, partout, pour toujours',
  },
  {
    icon: Award,
    title: 'Qualité garantie',
    description: 'Tous les livres sont sélectionnés pour leur qualité et authenticité',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">
            Pourquoi choisir E-Book Store ?
          </h2>
          <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            Nous nous engageons à offrir la meilleure expérience de lecture numérique
            avec des fonctionnalités conçues pour les amateurs de livres.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-dark-100 dark:border-dark-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-dark-600 dark:text-dark-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
