import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Users,
  BookOpen,
  Award,
  TrendingUp,
  Globe,
  Mail,
  MapPin,
  Phone,
  Github,
} from 'lucide-react';

const values = [
  {
    icon: BookOpen,
    title: 'Contenu de qualité',
    description: 'Nous sélectionnons uniquement la meilleure littérature pour garantir que chaque lecture en vaut la peine.',
  },
  {
    icon: Heart,
    title: 'Le lecteur d\'abord',
    description: 'Chaque décision que nous prenons place la satisfaction de nos lecteurs au premier plan.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans tout ce que nous faisons, de la sélection au service.',
  },
  {
    icon: Users,
    title: 'Communauté',
    description: 'Construire une communauté mondiale de lecteurs et d\'auteurs passionnés.',
  },
];

const stats = [
  { icon: BookOpen, value: '50 000+', label: 'eBooks disponibles' },
  { icon: Users, value: '100 000+', label: 'Lecteurs satisfaits' },
  { icon: Globe, value: '150+', label: 'Pays desservis' },
  { icon: TrendingUp, value: '99%', label: 'Taux de satisfaction' },
];

export function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-24 pb-16 bg-white dark:bg-dark-900"
    >
      <section className="section-padding bg-gradient-to-br from-beige-50 via-white to-primary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 dark:text-white mb-6">
              À propos d'E-Book Store
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400">
              Nous avons pour mission de rendre la grande littérature accessible à tous,
              partout. Fondés avec une passion pour la lecture et une vision pour l'innovation
              numérique, nous sommes devenus une plateforme de confiance pour les amoureux
              du livre du monde entier.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                <Target className="w-4 h-4" />
                <span className="font-medium text-sm">Notre Mission</span>
              </div>
              <h2 className="text-3xl font-display font-bold text-dark-900 dark:text-white mb-4">
                Démocratiser l'accès au savoir
              </h2>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
                Notre mission est de briser les barrières à la lecture. Nous croyons que chacun
                mérite l'accès à une littérature de qualité, quel que soit son lieu ou ses
                circonstances. En exploitant la technologie, nous facilitons plus que jamais
                la découverte, l'achat et la lecture de livres partout dans le monde.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/2908984/pexels-photo-2908984.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Personne en train de lire"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mt-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1 relative"
            >
              <img
                src="https://images.pexels.com/photos/4172997/pexels-photo-4172997.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Vision du futur"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-dark-900 dark:bg-dark-700 rounded-2xl flex items-center justify-center shadow-lg">
                <Eye className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                <Eye className="w-4 h-4" />
                <span className="font-medium text-sm">Notre Vision</span>
              </div>
              <h2 className="text-3xl font-display font-bold text-dark-900 dark:text-white mb-4">
                L'avenir de la lecture numérique
              </h2>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
                Nous imaginons un monde où les lecteurs sont profondément connectés par leur
                amour des livres. Notre plateforme continuera d'évoluer, intégrant les
                technologies de pointe pour enrichir l'expérience de lecture tout en
                préservant la magie qui rend les livres si spéciaux.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-50 dark:bg-dark-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-dark-900 dark:text-white mb-4">
              Nos Valeurs
            </h2>
            <p className="text-dark-600 dark:text-dark-400">
              Les principes qui guident tout ce que nous faisons
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white dark:bg-dark-900 border border-dark-100 dark:border-dark-700 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-dark-900 dark:text-white mb-4">
              Notre impact en chiffres
            </h2>
            <p className="text-dark-600 dark:text-dark-400">
              Faire une différence dans la vie des lecteurs du monde entier
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-dark-600 dark:text-dark-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-50 dark:bg-dark-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-display font-bold text-dark-900 dark:text-white mb-4">
              Rencontre avec le développeur
            </h2>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-6">
                <span className="text-4xl font-bold text-white">IC</span>
              </div>
              <h3 className="text-2xl font-semibold text-dark-900 dark:text-white mb-2">
                Ibrahima Camara
              </h3>
              <p className="text-primary-500 font-medium mb-4">Développeur Full Stack</p>
              <p className="text-dark-600 dark:text-dark-400 mb-6 max-w-xl">
                Passionné par la création d'applications web belles et fonctionnelles.
                Ce projet présente les pratiques modernes de développement frontend avec
                React, TypeScript et Tailwind CSS.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 text-dark-600 dark:text-dark-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Ibrahima.dev@proton.me</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+221 77 839 24 67</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Disponible dans le monde entier</span>
                </div>
              </div>
              <div className="mt-4">
                <a
                  href="https://github.com/Cami25-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-900 dark:bg-dark-700 text-white hover:bg-dark-800 dark:hover:bg-dark-600 transition-colors"
                >
                  <Github className="w-5 h-5" />
                  Cami25-code
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
