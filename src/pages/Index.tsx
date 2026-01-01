import { useEffect, useState, useCallback } from 'react';
import Firework from '@/components/Firework';
import Sparkles from '@/components/Sparkles';
import niamulPhoto from '@/assets/niamul.png';

interface FireworkData {
  id: number;
  x: number;
  y: number;
  color: string;
}

const FIREWORK_COLORS = [
  '#FFD700', // Gold
  '#FF4444', // Red
  '#44AAFF', // Blue
  '#AA44FF', // Purple
  '#44FF88', // Green
  '#FF8844', // Orange
  '#FF66AA', // Pink
  '#FFFFFF', // White
];

const Index = () => {
  const [fireworks, setFireworks] = useState<FireworkData[]>([]);
  const [showContent, setShowContent] = useState(false);
  const [showYear, setShowYear] = useState(false);
  const [showBengali, setShowBengali] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);

  const createFirework = useCallback(() => {
    const newFirework: FireworkData = {
      id: Date.now() + Math.random(),
      x: Math.random() * window.innerWidth * 0.8 + window.innerWidth * 0.1,
      y: Math.random() * window.innerHeight * 0.5 + window.innerHeight * 0.1,
      color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
    };
    setFireworks((prev) => [...prev, newFirework]);
  }, []);

  const removeFirework = useCallback((id: number) => {
    setFireworks((prev) => prev.filter((fw) => fw.id !== id));
  }, []);

  useEffect(() => {
    // Staggered text reveals
    setTimeout(() => setShowContent(true), 300);
    setTimeout(() => setShowYear(true), 800);
    setTimeout(() => setShowBengali(true), 1500);
    setTimeout(() => setShowEnglish(true), 2200);

    // Create fireworks continuously
    const interval = setInterval(() => {
      createFirework();
    }, 500);

    // Create initial burst
    for (let i = 0; i < 5; i++) {
      setTimeout(createFirework, i * 200);
    }

    return () => {
      clearInterval(interval);
    };
  }, [createFirework]);

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-muted/20" />
      
      {/* Sparkles background */}
      <Sparkles />

      {/* Fireworks */}
      {fireworks.map((fw) => (
        <Firework
          key={fw.id}
          x={fw.x}
          y={fw.y}
          color={fw.color}
          onComplete={() => removeFirework(fw.id)}
        />
      ))}

      {/* Animated Photo in Center */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="animate-float-photo">
          <div className="animate-rotate-photo">
            <div className="relative">
              <img 
                src={niamulPhoto} 
                alt="Niamul" 
                className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-primary animate-pulse-glow"
                style={{
                  boxShadow: '0 0 60px hsl(45 100% 55% / 0.6), 0 0 100px hsl(45 100% 55% / 0.3)'
                }}
              />
              {/* Glowing ring around photo */}
              <div 
                className="absolute inset-0 rounded-full border-4 border-primary/50 animate-ping"
                style={{ animationDuration: '2s' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Orbiting 2026 */}
      {showYear && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="animate-orbit-2026">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl font-black year-text whitespace-nowrap"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              2026
            </h1>
          </div>
        </div>
      )}

      {/* Orbiting Welcome text */}
      {showContent && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div 
            className="animate-orbit"
            style={{ 
              '--orbit-radius': '200px',
              animationDuration: '18s',
              animationDirection: 'reverse'
            } as React.CSSProperties}
          >
            <h2 className="text-lg md:text-2xl font-bold text-foreground welcome-text whitespace-nowrap">
              🎆 Welcome to 🎆
            </h2>
          </div>
        </div>
      )}

      {/* Orbiting Bengali text */}
      {showBengali && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div 
            className="animate-orbit"
            style={{ 
              '--orbit-radius': '280px',
              animationDuration: '22s'
            } as React.CSSProperties}
          >
            <p className="text-base md:text-xl text-muted-foreground whitespace-nowrap">
              ✨ নতুন বছরের শুভেচ্ছা! ✨
            </p>
          </div>
        </div>
      )}

      {/* Orbiting Happy New Year */}
      {showEnglish && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div 
            className="animate-orbit"
            style={{ 
              '--orbit-radius': '350px',
              animationDuration: '25s',
              animationDirection: 'reverse'
            } as React.CSSProperties}
          >
            <p className="text-base md:text-xl text-primary whitespace-nowrap font-bold">
              🎉 Happy New Year! 🎉
            </p>
          </div>
        </div>
      )}

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/10 to-transparent z-0" />
    </main>
  );
};

export default Index;
