import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { BloomingIntro } from './components/BloomingIntro';
import { FallingPetals } from './components/FallingPetals';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { EventsSection } from './components/EventsSection';
import { CountdownSection } from './components/CountdownSection';
import { GallerySection } from './components/GallerySection';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleShowToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3400);
  }, []);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FFF9F3] text-[#2E2728]">
      {showIntro && <BloomingIntro key={introKey} onComplete={handleCompleteIntro} />}

      {/* Ambient theme-matching falling flowers & petals across the invitation */}
      {!showIntro && (
        <FallingPetals count={16} variant="garden" className="fixed inset-0 z-30" />
      )}

      <Navbar onReplayIntro={handleReplayIntro} />

      <main>
        <HeroSection onShowToast={handleShowToast} />
        <StorySection />
        <EventsSection onShowToast={handleShowToast} />
        <CountdownSection onShowToast={handleShowToast} />
        <GallerySection />
        <VenueSection />
        <RsvpSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />

      {/* Confirmation Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#2E2728]/92 text-[#FFF9F3] border border-[#C6A46A]/45 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs sm:text-sm transition-all duration-300 ${
          toastMsg
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <CalendarCheck className="w-4 h-4 text-[#F6D5C1] shrink-0" />
        <span>{toastMsg}</span>
      </div>
    </div>
  );
}

export default App;
