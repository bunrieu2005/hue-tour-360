'use client';

interface SiteBackgroundProps {
  imageUrl?: string;
  imageOpacity?: number;
  topGlowWidth?: number;
}

export default function SiteBackground({
  imageUrl = 'https://images.unsplash.com/photo-1705823637026-92c0ef6d6222?w=1800&h=1000&fit=crop&auto=format',
  imageOpacity = 0.15,
  topGlowWidth = 1100,
}: SiteBackgroundProps) {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center mix-blend-luminosity"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          opacity: imageOpacity,
        }}
      />
      <div
        className="absolute left-1/2 top-0 h-[650px] -translate-x-1/2 bg-gradient-to-b from-amber-600/15 via-red-950/20 to-transparent blur-3xl"
        style={{ width: topGlowWidth }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-black via-black/80 to-transparent" />
    </div>
  );
}
