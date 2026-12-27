import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OurWork } from './components/OurWork';
import { Packages } from './components/Packages';
import { HowItWorks } from './components/HowItWorks';
import { Faq } from './components/Faq';
import { OrderForm } from './components/OrderForm';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';
import type { PackagePlan } from './data/siteConfig';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PackagePlan['id'] | ''>('');

  const handleChoosePackage = (planId: PackagePlan['id']) => {
    setSelectedPlan(planId);
    const startSection = document.getElementById('start');
    if (startSection) {
      startSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#0B1B3F]">
      <Header />
      <main>
        <Hero />
        <OurWork />
        <Packages selectedPlan={selectedPlan} onSelectPlan={handleChoosePackage} />
        <HowItWorks />
        <Faq />
        <OrderForm selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
      </main>
      <Footer />
      <MobileStickyCta />
    </div>
  );
}
