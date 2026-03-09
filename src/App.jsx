import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Team from "./Pages/Team";
import Career from "./Pages/Career";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import CaseStudies from "./Pages/CaseStudies";

// Service detail pages
import SocialResearchServices from "./Pages/Services/SocialResearchServices";
import MarketResearchServices from "./Pages/Services/MarketResearchServices";
import BusinessConsultancyServices from "./Pages/Services/BusinessConsultancyServices";
import BrandingAdvertisingServices from "./Pages/Services/BrandingAdvertisingServices";
import ITSolutionsServices from "./Pages/Services/ITSolutionsServices";
import ManpowerSupportServices from "./Pages/Services/ManpowerSupportServices";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />

            {/* Insights */}
            <Route path="/insights/blogs" element={<Blogs />} />
            <Route path="/insights/case-studies" element={<CaseStudies />} />

            {/* Services detail pages */}
            <Route
              path="/services/social-research"
              element={<SocialResearchServices />}
            />
            <Route
              path="/services/market-research"
              element={<MarketResearchServices />}
            />
            <Route
              path="/services/business-consultancy"
              element={<BusinessConsultancyServices />}
            />
            <Route
              path="/services/branding-advertisement"
              element={<BrandingAdvertisingServices />}
            />
            <Route
              path="/services/it-solutions"
              element={<ITSolutionsServices />}
            />
            <Route
              path="/services/manpower-support"
              element={<ManpowerSupportServices />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
