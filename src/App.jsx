import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Accueil from "./pages/Accueil";
import Contact from "./pages/Contact";
import APropos from "./pages/APropos";
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  const [panier, setPanier] = useState([]);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Header panier={panier} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/services" element={<Services />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}