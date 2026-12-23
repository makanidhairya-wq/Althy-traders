import Header from "./components/Header";
import { ProductShowcase } from "./components/ProductShowcase";
import { BenefitsSection } from "./components/BenefitsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";
import { ThemeProvider } from "./components/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-500">
        {/* Header with Navigation */}
        <Header />

        {/* Hero Section with Product Showcase */}
        <ProductShowcase />

        {/* Benefits Section */}
        <BenefitsSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}