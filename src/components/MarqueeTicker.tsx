import { motion } from 'framer-motion';

const messages = [
  '🎮 DESBLOQUEO PS4 / PS5 — Consulta precios',
  '🔥 NINTENDO SWITCH — Atmosphere CFW + Juegos',
  '⚡ XBOX SERIES — Dev Mode + RetroArch',
  '🛠️ MANTENIMIENTO — Limpieza + Pasta Térmica',
  '💾 DISCO DURO CON JUEGOS — Listo para jugar',
  '📱 PSP / PS VITA — CFW + Catálogo completo',
  '🕹️ RETRO GAMING — Emuladores SNES, N64, Sega',
  '✅ GARANTÍA EN TODOS LOS SERVICIOS',
  '📞 WhatsApp: +56 9 8603 7780',
];

export default function MarqueeTicker() {
  const doubled = [...messages, ...messages];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-cyan-900/40 border-y border-purple-500/20 py-3">
      {/* Scanline */}
      <div className="absolute inset-0 scanline opacity-50" />

      {/* Glow edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#020208] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#020208] to-transparent z-10" />

      <motion.div
        className="flex gap-10 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 40,
            ease: 'linear',
          },
        }}
      >
        {doubled.map((msg, i) => (
          <span
            key={i}
            className="text-sm font-bold text-white/80 flex items-center gap-2 shrink-0"
          >
            {msg}
            <span className="text-purple-500/50">●</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
