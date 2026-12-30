import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroSplash } from './components/IntroSplash';
import { ProcessSection } from './components/ProcessSection';
import { ProgressGallery } from './components/ProgressGallery';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [introRevealed, setIntroRevealed] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'gypsum',
    'painting',
    'tiling',
    'kitchen',
  ]);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleServiceAndJump = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId],
    );
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#181512] text-[#F6F2EC] flex flex-col">
      <IntroSplash onRevealStart={() => setIntroRevealed(true)} />
      <Header onQuoteClick={scrollToQuote} revealed={introRevealed} />
      <main className="flex-1">
        <Hero onQuoteClick={scrollToQuote} revealed={introRevealed} />
        <ServicesSection
          selectedServices={selectedServices}
          onToggleServiceAndJump={handleToggleServiceAndJump}
        />
        <ProcessSection onQuoteClick={scrollToQuote} />
        <ProgressGallery />
        <TestimonialsSection />
        <QuoteSection
          selectedServices={selectedServices}
          onChangeSelectedServices={setSelectedServices}
        />
      </main>
      <Footer />
    </div>
  );
}
