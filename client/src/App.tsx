import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import ContactPage from "@/pages/ContactPage";
import ServicesPage from "@/pages/ServicesPage";
import IndustriesPage from "@/pages/IndustriesPage";
import SolutionsPage from "@/pages/SolutionsPage";
import AboutPage from "@/pages/AboutPage";
import CaseStudiesPage from "@/pages/CaseStudiesPage";
import TermsPage from "@/pages/TermsPage";
import PrivacyPage from "@/pages/PrivacyPage";
import CookiesPage from "@/pages/CookiesPage";
import SecurityPage from "@/pages/SecurityPage";
import GdprPage from "@/pages/GdprPage";
import MiningFleetSafety from "@/pages/case-studies/MiningFleetSafety";
import CityTransitOptimization from "@/pages/case-studies/CityTransitOptimization";
import EmergencyResponseFleet from "@/pages/case-studies/EmergencyResponseFleet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/solutions" component={SolutionsPage} />
        <Route path="/case-studies" component={CaseStudiesPage} />
        <Route path="/case-studies/mining-fleet-safety" component={MiningFleetSafety} />
        <Route path="/case-studies/city-transit-optimization" component={CityTransitOptimization} />
        <Route path="/case-studies/emergency-response-fleet" component={EmergencyResponseFleet} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/terms" component={TermsPage} />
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
    </QueryClientProvider>
  );
}

export default App;
