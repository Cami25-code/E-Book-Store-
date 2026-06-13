import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import {
  HomePage,
  ProductsPage,
  BookDetailsPage,
  AboutPage,
  LoginPage,
  SignupPage,
  DashboardPage,
  ContactPage,
} from '../pages';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="produits" element={<ProductsPage />} />
        <Route path="livres/:id" element={<BookDetailsPage />} />
        <Route path="a-propos" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="connexion" element={<LoginPage />} />
        <Route path="inscription" element={<SignupPage />} />
        <Route path="tableau-de-bord" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}
