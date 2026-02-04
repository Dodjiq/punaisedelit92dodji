import React from "react";
import "./App.css";
import "./styles/design-system.css";
import "./styles/animations.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FloatingCTA from "./components/shared/FloatingCTA";

// Pages
import HomePage from "./pages/Home/HomePage";
import UrgencePage from "./pages/Urgence/UrgencePage";
import ProfessionnelsPage from "./pages/Professionnels/ProfessionnelsPage";
import TechnologiePage from "./pages/Technologie/TechnologiePage";
import GarantiePage from "./pages/Garantie/GarantiePage";
import CertificationsPage from "./pages/Certifications/CertificationsPage";
import DevisPage from "./pages/Devis/DevisPage";
import VillesPage from "./pages/Villes/VillesPage";
import EquipePage from "./pages/Equipe/EquipePage";
import AProposPage from "./pages/APropos/AProposPage";
import TarifsPage from "./pages/Tarifs/TarifsPage";
import FAQPage from "./pages/FAQ/FAQPage";
import GlossairePage from "./pages/Glossaire/GlossairePage";
import EtatDesLieuxPage from "./pages/EtatDesLieux/EtatDesLieuxPage";

// Templates dynamiques
import CityTemplate from "./templates/CityTemplate";
import PillarTemplate from "./templates/PillarTemplate";
import InterventionTemplate from "./templates/InterventionTemplate";
import ArticleTemplate from "./templates/ArticleTemplate";

// Layout wrapper avec Header/Footer classique
const Layout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <FloatingCTA />
    </>
  );
};

// Layout minimaliste pour les templates dark (sans Header/Footer classiques)
const DarkLayout = ({ children }) => {
  return (
    <>
      {children}
      <FloatingCTA />
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/urgence" element={<Layout><UrgencePage /></Layout>} />
            <Route path="/professionnels" element={<Layout><ProfessionnelsPage /></Layout>} />
            <Route path="/technologie" element={<Layout><TechnologiePage /></Layout>} />
            <Route path="/garantie" element={<Layout><GarantiePage /></Layout>} />
            <Route path="/certifications" element={<Layout><CertificationsPage /></Layout>} />
            <Route path="/devis" element={<Layout><DevisPage /></Layout>} />
            <Route path="/equipe" element={<Layout><EquipePage /></Layout>} />
            <Route path="/a-propos" element={<Layout><AProposPage /></Layout>} />
            <Route path="/tarifs" element={<Layout><TarifsPage /></Layout>} />
            <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
            <Route path="/glossaire" element={<Layout><GlossairePage /></Layout>} />
            
            {/* État des lieux - Contenu Pilier SEO */}
            <Route path="/etat-des-lieux-92" element={<Layout><EtatDesLieuxPage /></Layout>} />
            
            {/* Cities Hub */}
            <Route path="/villes" element={<Layout><VillesPage /></Layout>} />
            
            {/* Route dynamique SEO-friendly pour les villes */}
            <Route path="/traitement-punaises-de-lit/:slug" element={<Layout><CityTemplate /></Layout>} />
            
            {/* Template Pillar - Hub Local (Interventions & Infos) */}
            <Route path="/interventions-punaises/:slug" element={<DarkLayout><PillarTemplate /></DarkLayout>} />
            
            {/* Template Intervention - Preuve Sociale */}
            <Route path="/intervention/:slug" element={<DarkLayout><InterventionTemplate /></DarkLayout>} />
            
            {/* Template Article Info - Longue Traîne SEO */}
            <Route path="/guide/:slug" element={<DarkLayout><ArticleTemplate /></DarkLayout>} />
            
            {/* Redirection ancienne route vers nouvelle route SEO */}
            <Route path="/ville/:slug" element={<Navigate to="/villes" replace />} />
            
            {/* Fallback */}
            <Route path="*" element={<Layout><HomePage /></Layout>} />
          </Routes>
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
