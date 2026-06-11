import { useEffect, useState } from 'react';

export default function GlowBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoved, setIsMoved] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isMoved) setIsMoved(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMoved]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#020203]">
      {/* Dynamic Cursor Light Glow (Hardware Accelerated transitions) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ease-in-out"
        style={{
          opacity: isMoved ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.08), transparent 80%)`,
        }}
      />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 -left-32 h-[450px] w-[450px] rounded-full bg-brand-primary/10 blur-[130px] animate-pulse duration-[12000ms] ease-in-out" />
      <div className="absolute top-2/3 right-1/4 h-[350px] w-[350px] rounded-full bg-brand-secondary/10 blur-[120px] animate-pulse duration-[10000ms] delay-1000 ease-in-out" />
      <div className="absolute top-12 right-20 h-[250px] w-[250px] rounded-full bg-brand-accent/5 blur-[100px]" />

      {/* Grid Pattern Mesh */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
}
