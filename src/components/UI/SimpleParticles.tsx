import React from 'react';

interface SimpleParticlesProps {
  count?: number;
}

export default function SimpleParticles({ count = 30 }: SimpleParticlesProps) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4, // Bigger particles
    left: Math.random() * 100,
    top: Math.random() * 100,
    animationDelay: Math.random() * 5,
    animationDuration: 8 + Math.random() * 10, // Faster animation
    opacity: Math.random() * 0.6 + 0.3 // More visible
  }));

  return (
    <>
      {/* Add global styles for particle animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float-up {
            0% {
              transform: translateY(0px) translateX(0px);
              opacity: 0.1;
            }
            50% {
              opacity: 0.4;
              transform: translateY(-20px) translateX(10px);
            }
            100% {
              transform: translateY(-40px) translateX(0px);
              opacity: 0.1;
            }
          }

          @keyframes drift {
            0% {
              transform: translateX(0px) translateY(0px);
            }
            25% {
              transform: translateX(10px) translateY(-10px);
            }
            50% {
              transform: translateX(-5px) translateY(-20px);
            }
            75% {
              transform: translateX(-10px) translateY(-10px);
            }
            100% {
              transform: translateX(0px) translateY(0px);
            }
          }

          .particle-float {
            animation: float-up infinite ease-in-out alternate;
          }

          .particle-drift {
            animation: drift infinite ease-in-out;
          }
        `
      }} />

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={`absolute rounded-full bg-blue-500 shadow-lg ${
              particle.id % 2 === 0 ? 'particle-float' : 'particle-drift'
            }`}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              opacity: particle.opacity,
              animationDelay: `${particle.animationDelay}s`,
              animationDuration: `${particle.animationDuration}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}