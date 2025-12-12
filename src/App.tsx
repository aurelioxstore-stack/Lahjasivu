import { useState } from 'react';
import HeroSection from './components/HeroSection';
import DossierSection from './components/DossierSection';
import FieldOperations from './components/FieldOperations';
import LegendSection from './components/LegendSection';
import ContactSection from './components/ContactSection';
import ChristmasGate from './components/ChristmasGate';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  if (!isUnlocked) {
    return <ChristmasGate onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <div className="min-h-screen bg-dark font-sans text-white">
      <HeroSection />
      <DossierSection />
      <FieldOperations />
      <LegendSection />
      <ContactSection />
    </div>
  );
}

export default App;
