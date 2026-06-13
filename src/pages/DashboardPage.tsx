import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Heart,
  BookOpen,
  Clock,
  Settings,
  LogOut,
  Edit,
  ShoppingBag,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { books } from '../data/mockData';
import { BookCard, Button } from '../components';
import { formatPrice } from '../utils/format';

type Tab = 'profile' | 'favorites' | 'library' | 'history';

export function DashboardPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  if (!isAuthenticated) {
    return <Navigate to="/connexion" replace />;
  }

  const favoriteBooks = books.filter((book) => user?.favorites.includes(book.id));
  const libraryBooks = books.filter((book) => user?.library.includes(book.id));

  const tabs = [
    { id: 'profile' as const, label: 'Profil', icon: User },
    { id: 'favorites' as const, label: 'Favoris', icon: Heart, count: favoriteBooks.length },
    { id: 'library' as const, label: 'Ma bibliothèque', icon: BookOpen, count: libraryBooks.length },
    { id: 'history' as const, label: 'Historique', icon: Clock },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-24 pb-16 bg-dark-50 dark:bg-dark-900"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-dark-100 dark:border-dark-700 p-6">
              <div className="text-center mb-6">
                <img
                  src={user?.avatar}
                  alt={user?.firstName}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                />
                <h2 className="text-xl font-semibold text-dark-900 dark:text-white">
                  {user?.firstName} {user?.lastName}
                </h2>
                <p className="text-dark-500 dark:text-dark-400">{user?.email}</p>
              </div>

              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-500 text-white'
                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </div>
                    {tab.count !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          activeTab === tab.id
                            ? 'bg-white/20 text-white'
                            : 'bg-dark-200 dark:bg-dark-600 text-dark-600 dark:text-dark-300'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>

              <div className="border-t border-dark-100 dark:border-dark-700 mt-6 pt-6 space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>Paramètres</span>
                </button>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Déconnexion</span>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-dark-100 dark:border-dark-700 p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white">
                    Informations du profil
                  </h2>
                  <Button variant="outline" size="sm" icon={<Edit className="w-4 h-4" />}>
                    Modifier le profil
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-600 dark:text-dark-400 mb-2">
                      Prénom
                    </label>
                    <p className="text-dark-900 dark:text-white">{user?.firstName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-600 dark:text-dark-400 mb-2">
                      Nom
                    </label>
                    <p className="text-dark-900 dark:text-white">{user?.lastName}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-dark-600 dark:text-dark-400 mb-2">
                      Adresse email
                    </label>
                    <p className="text-dark-900 dark:text-white">{user?.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-dark-100 dark:border-dark-700">
                  <div className="text-center p-4 rounded-xl bg-dark-50 dark:bg-dark-700">
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">
                      {libraryBooks.length}
                    </div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Livres possédés</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-dark-50 dark:bg-dark-700">
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">
                      {favoriteBooks.length}
                    </div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Favoris</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-dark-50 dark:bg-dark-700">
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">
                      {user?.purchaseHistory.length || 0}
                    </div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Achats</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-dark-50 dark:bg-dark-700">
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">Or</div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Niveau membre</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-dark-100 dark:border-dark-700 p-8">
                <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-6">
                  Mes Favoris
                </h2>
                {favoriteBooks.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favoriteBooks.map((book, index) => (
                      <BookCard key={book.id} book={book} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Heart className="w-12 h-12 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
                    <p className="text-dark-600 dark:text-dark-400 mb-4">
                      Vous n'avez pas encore de favoris.
                    </p>
                    <Link to="/produits">
                      <Button>Parcourir les livres</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'library' && (
              <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-dark-100 dark:border-dark-700 p-8">
                <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-6">
                  Ma Bibliothèque
                </h2>
                {libraryBooks.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {libraryBooks.map((book, index) => (
                      <BookCard key={book.id} book={book} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
                    <p className="text-dark-600 dark:text-dark-400 mb-4">
                      Votre bibliothèque est vide. Commencez à constituer votre collection !
                    </p>
                    <Link to="/produits">
                      <Button>Acheter maintenant</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'history' && (
              <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-dark-100 dark:border-dark-700 p-8">
                <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-6">
                  Historique des achats
                </h2>
                {user?.purchaseHistory && user.purchaseHistory.length > 0 ? (
                  <div className="space-y-4">
                    {user.purchaseHistory.map((purchase) => {
                      const book = books.find((b) => b.id === purchase.bookId);
                      return book ? (
                        <div
                          key={purchase.id}
                          className="flex items-center gap-4 p-4 rounded-xl bg-dark-50 dark:bg-dark-700"
                        >
                          <img
                            src={book.coverImage}
                            alt={book.title}
                            className="w-16 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-dark-900 dark:text-white">
                              {book.title}
                            </h3>
                            <p className="text-sm text-dark-500 dark:text-dark-400">
                              {book.author}
                            </p>
                            <p className="text-sm text-dark-400 dark:text-dark-500">
                              Acheté le{' '}
                              {new Date(purchase.date).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-dark-900 dark:text-white">
                              {formatPrice(purchase.price)}
                            </p>
                            <Link
                              to={`/livres/${book.id}`}
                              className="text-sm text-primary-500 hover:text-primary-600"
                            >
                              Voir les détails
                            </Link>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-12 h-12 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
                    <p className="text-dark-600 dark:text-dark-400 mb-4">
                      Aucun historique d'achat pour le moment.
                    </p>
                    <Link to="/produits">
                      <Button>Commencer mes achats</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
