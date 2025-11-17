import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Programs Section */}
      <ProgramsSection />

      {/* Footer */}
      <Footer />

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </main>
  );
}
