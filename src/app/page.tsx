import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { SocialProof } from "@/components/landing/SocialProof";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PricingSection } from "@/components/landing/PricingSection";
import { ComparisonTable } from "@/components/landing/ComparisonTable";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0D0B1C] text-white selection:bg-buyit-magenta selection:text-white relative overflow-x-hidden">
      {/* 1. Navbar Flotante Píldora de Vidrio */}
      <Navbar />

      <main>
        {/* 2. Hero Section con Mockup Flotante de Vidrio */}
        <HeroSection />

        {/* 3. Prueba Social y Métricas Clave */}
        <SocialProof />

        {/* 4. Características Principales */}
        <FeaturesSection />

        {/* 5. Cómo funciona en 3 simples pasos */}
        <HowItWorks />

        {/* 6. Sección de Precios (3 Planes Exactos) */}
        <PricingSection />

        {/* 7. Tabla Comparativa de Funcionalidades */}
        <ComparisonTable />

        {/* 8. Preguntas Frecuentes (Acordeón Interactivo) */}
        <FAQSection />
      </main>

      {/* 9. Banner Final de Conversión & Footer */}
      <Footer />
    </div>
  );
}
