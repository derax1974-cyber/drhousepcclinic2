import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, Gamepad2, Wrench, Download, Shield, MessageCircle } from 'lucide-react';

const banners = [
  {
    id: 1,
    badge: '🔥 OFERTA ESPECIAL',
    title: 'Desbloqueo + Carga de Juegos',
    subtitle: '¡Combo Gamer!',
    description: 'Desbloquea tu consola y llévala cargada con los mejores títulos. PS4, PS5, Switch, Xbox y más.',
    cta: 'Cotizar Ahora',
    ctaLink: 'https://wa.me/56986037780?text=Hola,%20quiero%20cotizar%20el%20combo%20desbloqueo%20%2B%20juegos',
    image: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=900',
    gradient: 'from-purple-900/90 via-purple-900/70 to-transparent',
    accentColor: 'purple',
    icon: Gamepad2,
    particles: ['🎮', '🕹️', '🎯', '⭐'],
  },
  {
    id: 2,
    badge: '⚡ SERVICIO EXPRESS',
    title: 'Mantenimiento Profesional',
    subtitle: '¡Tu consola como nueva!',
    description: 'Limpieza profunda, cambio de pasta térmica, reparación de puertos HDMI y lectora. Diagnóstico gratis.',
    cta: 'Agendar Servicio',
    ctaLink: 'https://wa.me/56986037780?text=Hola,%20necesito%20mantenimiento%20para%20mi%20consola',
    image: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=900',
    gradient: 'from-cyan-900/90 via-cyan-900/70 to-transparent',
    accentColor: 'cyan',
    icon: Wrench,
    particles: ['🔧', '⚙️', '🛠️', '✨'],
  },
  {
    id: 3,
    badge: '🌟 MÁS VENDIDO',
    title: 'Nintendo Switch',
    subtitle: 'Atmosphere CFW',
    description: 'Desbloqueo completo con Atmosphere. Miles de juegos, emuladores retro y MicroSD preparada lista para jugar.',
    cta: 'Quiero Info',
    ctaLink: 'https://wa.me/56986037780?text=Hola,%20quiero%20desbloquear%20mi%20Nintendo%20Switch',
    image: 'https://images.pexels.com/photos/34482313/pexels-photo-34482313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=900',
    gradient: 'from-red-900/90 via-red-900/70 to-transparent',
    accentColor: 'red',
    icon: Download,
    particles: ['🍄', '⭐', '🌟', '🎮'],
  },
  {
    id: 4,
    badge: '💎 PREMIUM',
    title: 'PlayStation 4 & PS5',
    subtitle: 'Jailbreak Completo',
    description: 'HEN, FPKGs y miles de juegos. Catálogo completo con DLCs, actualizaciones y todo configurado para ti.',
    cta: 'Consultar',
    ctaLink: 'https://wa.me/56986037780?text=Hola,%20quiero%20desbloquear%20mi%20PlayStation',
    image: 'https://images.pexels.com/photos/33513532/pexels-photo-33513532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=900',
    gradient: 'from-blue-900/90 via-blue-900/70 to-transparent',
    accentColor: 'blue',
    icon: Shield,
    particles: ['🎯', '🏆', '💎', '🎮'],
  },
  {
    id: 5,
    badge: '🎯 XBOX SERIES',
    title: 'Xbox Series X / S',
    subtitle: 'Dev Mode + RetroArch',
    description: 'Configura tu Xbox con Dev Mode, RetroArch y miles de juegos retro. SNES, N64, PS1, Sega y mucho más.',
    cta: 'Más Info',
    ctaLink: 'https://wa.me/56986037780?text=Hola,%20quiero%20configurar%20mi%20Xbox%20Series',
    image: 'https://images.pexels.com/photos/14629387/pexels-photo-14629387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=900',
    gradient: 'from-green-900/90 via-green-900/70 to-transparent',
    accentColor: 'green',
    icon: Zap,
    particles: ['🟢', '⚡', '🎯', '🕹️'],
  },
];

const accentStyles: Record<string, { ring: string; bg: string; text: string; shadow: string; glow: string }> = {
  purple: {
    ring: 'ring-purple-500',
    bg: 'bg-gradient-to-r from-purple-600 to-violet-600',
    text: 'text-purple-400',
    shadow: 'shadow-purple-500/40',
    glow: 'rgba(139,92,246,0.3)',
  },
  cyan: {
    ring: 'ring-cyan-500',
    bg: 'bg-gradient-to-r from-cyan-600 to-teal-600',
    text: 'text-cyan-400',
    shadow: 'shadow-cyan-500/40',
    glow: 'rgba(6,182,212,0.3)',
  },
  red: {
    ring: 'ring-red-500',
    bg: 'bg-gradient-to-r from-red-600 to-rose-600',
    text: 'text-red-400',
    shadow: 'shadow-red-500/40',
    glow: 'rgba(239,68,68,0.3)',
  },
  blue: {
    ring: 'ring-blue-500',
    bg: 'bg-gradient-to-r from-blue-600 to-indigo-600',
    text: 'text-blue-400',
    shadow: 'shadow-blue-500/40',
    glow: 'rgba(59,130,246,0.3)',
  },
  green: {
    ring: 'ring-green-500',
    bg: 'bg-gradient-to-r from-green-600 to-emerald-600',
    text: 'text-green-400',
    shadow: 'shadow-green-500/40',
    glow: 'rgba(34,197,94,0.3)',
  },
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 800 : -800,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -800 : 800,
    opacity: 0,
    scale: 0.9,
  }),
};

export default function PromoBanners() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback(
    (dir: number) => {
      setCurrent(([prev]) => {
        const next = (prev + dir + banners.length) % banners.length;
        return [next, dir];
      });
    },
    []
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  const banner = banners[current];
  const styles = accentStyles[banner.accentColor];

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#060614] to-[#020208]" />
      <div className="absolute inset-0 scanline" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-pink-400 font-semibold text-sm tracking-widest uppercase">📢 Promociones</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Ofertas Destacadas
            </span>
          </h2>
        </motion.div>

        {/* Banner Carousel */}
        <div
          className="relative rounded-3xl overflow-hidden border border-gray-800/50"
          style={{ minHeight: 400 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={banner.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 200, damping: 30 }}
              className="relative w-full"
              style={{ minHeight: 400 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-gray-900/30" />
                <div className="absolute inset-0 tech-grid opacity-30" />
              </div>

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {banner.particles.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute text-2xl sm:text-3xl opacity-20"
                    style={{
                      top: `${15 + i * 20}%`,
                      right: `${5 + i * 8}%`,
                    }}
                    animate={{
                      y: [-20, 20, -20],
                      rotate: [0, 10, -10, 0],
                      opacity: [0.15, 0.35, 0.15],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3 + i,
                      delay: i * 0.5,
                    }}
                  >
                    {p}
                  </motion.span>
                ))}
              </div>

              {/* Content */}
              <div className="relative z-10 flex items-center p-8 sm:p-12 lg:p-16" style={{ minHeight: 400 }}>
                <div className="max-w-xl">
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${styles.bg} text-white shadow-lg ${styles.shadow}`}>
                      <banner.icon className="w-4 h-4" />
                      {banner.badge}
                    </span>
                  </motion.div>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`${styles.text} font-bold text-lg mt-5 tracking-wide`}
                  >
                    {banner.subtitle}
                  </motion.p>

                  {/* Title */}
                  <motion.h3
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2 leading-tight"
                  >
                    {banner.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-300 mt-4 text-base sm:text-lg leading-relaxed max-w-md"
                  >
                    {banner.description}
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap gap-3 mt-8"
                  >
                    <a
                      href={banner.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-7 py-3.5 rounded-full ${styles.bg} text-white font-bold text-base hover:scale-105 transition-all shadow-xl ${styles.shadow} flex items-center gap-2`}
                    >
                      <MessageCircle className="w-5 h-5" />
                      {banner.cta}
                    </a>
                    <a
                      href="#contacto"
                      className="px-7 py-3.5 rounded-full border-2 border-white/20 text-white font-bold text-base hover:bg-white/10 transition-all backdrop-blur-sm"
                    >
                      Más Información
                    </a>
                  </motion.div>
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="text-white/40 text-xs font-mono">
                  {String(current + 1).padStart(2, '0')}/{String(banners.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent([i, i > current ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? `w-8 ${styles.bg}`
                    : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5 z-20">
            <motion.div
              key={`progress-${current}`}
              className={`h-full ${styles.bg}`}
              initial={{ width: '0%' }}
              animate={{ width: isPaused ? undefined : '100%' }}
              transition={{ duration: 5, ease: 'linear' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
