import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './layouts/SiteLayout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { WorkPage } from './pages/WorkPage.tsx';
import { CaseStudyPage } from './pages/CaseStudyPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
