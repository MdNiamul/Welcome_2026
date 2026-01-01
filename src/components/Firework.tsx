import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  angle: number;
  distance: number;
  color: string;
  size: number;
}

interface FireworkProps {
  x: number;
  y: number;
  color: string;
  onComplete: () => void;
}

const Firework = ({ x, y, color, onComplete }: FireworkProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isExploded, setIsExploded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExploded(true);
      const newParticles: Particle[] = [];
      const particleCount = 24 + Math.floor(Math.random() * 12);
      
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          angle: (360 / particleCount) * i + Math.random() * 15,
          distance: 80 + Math.random() * 120,
          color: color,
          size: 2 + Math.random() * 4,
        });
      }
      setParticles(newParticles);
    }, 100);

    const completeTimer = setTimeout(onComplete, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [color, onComplete]);

  return (
    <div 
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
    >
      {!isExploded && (
        <div 
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: color, boxShadow: `0 0 20px ${color}` }}
        />
      )}
      {isExploded && particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            boxShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}`,
            animation: `particle-fly 1.2s ease-out forwards`,
            transform: `rotate(${particle.angle}deg) translateY(-${particle.distance}px)`,
          }}
        />
      ))}
    </div>
  );
};

export default Firework;
