import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

const footerLinks = {
  entreprise: [
    { name: 'À propos', path: '/a-propos' },
    { name: 'Contact', path: '/contact' },
    { name: 'Carrières', path: '#' },
    { name: 'Presse', path: '#' },
  ],
  support: [
    { name: 'Centre d\'aide', path: '#' },
    { name: 'FAQ', path: '#' },
    { name: 'Livraison', path: '#' },
    { name: 'Retours', path: '#' },
  ],
  legal: [
    { name: 'Politique de confidentialité', path: '#' },
    { name: 'Conditions d\'utilisation', path: '#' },
    { name: 'Politique des cookies', path: '#' },
    { name: 'RGPD', path: '#' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: 'https://github.com/Cami25-code', label: 'GitHub' },
];

export function Footer() {
  return (
    <footer className="bg-dark-50 dark:bg-dark-800 border-t border-dark-100 dark:border-dark-700">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-dark-900 dark:text-white">
                E-Book Store
              </span>
            </Link>
            <p className="text-dark-600 dark:text-dark-400 mb-6 max-w-md">
              Votre destination de choix pour les livres numériques. Découvrez, explorez et
              plongez dans un monde de littérature.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                <Mail className="w-4 h-4" />
                <span>Ibrahima.dev@proton.me</span>
              </div>
              <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                <Phone className="w-4 h-4" />
                <span>+221 77 839 24 67</span>
              </div>
              <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                <MapPin className="w-4 h-4" />
                <span>Disponible dans le monde entier</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {footerLinks.entreprise.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Légal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-200 dark:border-dark-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              {new Date().getFullYear()} E-Book Store. Tous droits réservés.
            </p>
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              Conçu & Développé par{' '}
              <a
                href="https://github.com/Cami25-code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 font-medium hover:text-primary-600"
              >
                Ibrahima Camara
              </a>
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.1 }}
                  className="p-2 rounded-full bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-400 hover:text-primary-500 hover:bg-dark-200 dark:hover:bg-dark-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
