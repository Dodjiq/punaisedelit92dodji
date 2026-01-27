import React from "react";
import "./App.css";
import "./styles/design-system.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import VilleDetailPage from "./pages/Villes/VilleDetailPage";

// Template dynamique
import CityTemplate from "./templates/CityTemplate";

// Layout wrapper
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

function App() {
  return (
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
          
          {/* Cities Hub */}
          <Route path="/villes" element={<Layout><VillesPage /></Layout>} />
          
          {/* Route dynamique SEO-friendly pour les villes */}
          <Route path="/traitement-punaises-de-lit-:slug" element={<Layout><CityTemplate /></Layout>} />
          
          {/* Ancienne route (redirection) */}
          <Route path="/ville/:slug" element={<Layout><VilleDetailPage /></Layout>} />
          
          {/* Fallback */}
          <Route path="*" element={<Layout><HomePage /></Layout>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
