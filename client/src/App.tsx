import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import ZohoChat from "@/components/ui/zoho-chat";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import ContactPage from "@/pages/ContactPage";
import ServicesPage from "@/pages/ServicesPage";
import IndustriesPage from "@/pages/IndustriesPage";
import SolutionsPage from "@/pages/SolutionsPage";
import AboutPage from "@/pages/AboutPage";
import CulturePage from "@/pages/CulturePage";
import CaseStudiesPage from "@/pages/CaseStudiesPage";
import TermsPage from "@/pages/TermsPage";
import DeveloperPage from "@/pages/DeveloperPage";
import AgentPage from "@/pages/AgentPage";
import PrivacyPage from "@/pages/PrivacyPage";
import CookiesPage from "@/pages/CookiesPage";
import SecurityPage from "@/pages/SecurityPage";
import GdprPage from "@/pages/GdprPage";
import MiningFleetSafety from "@/pages/case-studies/MiningFleetSafety";
import CityTransitOptimization from "@/pages/case-studies/CityTransitOptimization";
import EmergencyResponseFleet from "@/pages/case-studies/EmergencyResponseFleet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useEffect } from "react";

// Industry pages
import LogisticsPage from "@/pages/industries/LogisticsPage";
import EducationPage from "@/pages/industries/EducationPage";
import HealthcarePage from "@/pages/industries/HealthcarePage";
import SecurityIndustryPage from "@/pages/industries/SecurityPage";
import AviationPage from "@/pages/industries/AviationPage";
import ManufacturingPage from "@/pages/industries/ManufacturingPage";
import ConstructionPage from "@/pages/industries/ConstructionPage";
import MiningPage from "@/pages/industries/MiningPage";

// Product pages
import GpsTrackingPage from "@/pages/products/GpsTrackingPage";
import SatelliteCommunicationPage from "@/pages/products/SatelliteCommunicationPage";
import AssetMonitoringPage from "@/pages/products/AssetMonitoringPage";
import FleetDashboardPage from "@/pages/products/FleetDashboardPage";

// Scroll to top component that will reset scroll position on route change
function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Get the hash fragment from the URL (if any)
    const hash = window.location.hash;
    
    if (hash) {
      // If URL contains a hash, first scroll to top
      window.scrollTo(0, 0);
      
      // Then try to find the element with that ID and scroll to it after a short delay
      // The delay gives the page time to render completely
      setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If no hash in URL, just scroll to top
      window.scrollTo(0, 0);
    }
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/culture" component={CulturePage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/products/gps-tracking" component={GpsTrackingPage} />
        <Route path="/products/satellite-communication" component={SatelliteCommunicationPage} />
        <Route path="/products/asset-monitoring" component={AssetMonitoringPage} />
        <Route path="/products/fleet-dashboard" component={FleetDashboardPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/industries/logistics" component={LogisticsPage} />
        <Route path="/industries/education" component={EducationPage} />
        <Route path="/industries/healthcare" component={HealthcarePage} />
        <Route path="/industries/security" component={SecurityIndustryPage} />
        <Route path="/industries/aviation" component={AviationPage} />
        <Route path="/industries/manufacturing" component={ManufacturingPage} />
        <Route path="/industries/construction" component={ConstructionPage} />
        <Route path="/industries/mining" component={MiningPage} />
        <Route path="/solutions" component={SolutionsPage} />
        <Route path="/case-studies" component={CaseStudiesPage} />
        <Route path="/case-studies/mining-fleet-safety" component={MiningFleetSafety} />
        <Route path="/case-studies/city-transit-optimization" component={CityTransitOptimization} />
        <Route path="/case-studies/emergency-response-fleet" component={EmergencyResponseFleet} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/terms" component={TermsPage} />
        <Route path="/developer" component={DeveloperPage} />
        <Route path="/agent" component={AgentPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route path="/cookies" component={CookiesPage} />
        <Route path="/gdpr" component={GdprPage} />
        <Route path="/security" component={SecurityPage} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
      <ZohoChat />
    </QueryClientProvider>
  );
}

export default App;
