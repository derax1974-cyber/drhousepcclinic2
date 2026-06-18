import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Rodríguez',
    console: 'PS4 Pro',
    text: 'Excelente servicio, me desbloquearon la PS4 en menos de una hora y me cargaron más de 50 juegos. Todo funcionando perfecto. ¡100% recomendado!',
    rating: 5,
    avatar: '🎮',
  },
  {
    name: 'María García',
    console: 'Nintendo Switch',
    text: 'Llevé mi Switch y quedó como nueva. Me instalaron Atmosphere con muchos juegos y emuladores. El servicio al cliente es increíble.',
    rating: 5,
    avatar: '🕹️',
  },
  {
    name: 'Andrés López',
    console: 'Xbox Series S',
    text: 'Configuraron el Dev Mode en mi Xbox Series S con RetroArch y todos los emuladores retro. Ahora tengo miles de juegos clásicos. ¡Brutal!',
    rating: 5,
    avatar: '🎯',
  },
  {
    name: 'Laura Martínez',
    console: 'PS3 Slim',
    text: 'Mi PS3 no leía discos, la repararon y además me la desbloquearon con CFW. Le cargaron juegos de PS3, PS2 y PS1. Increíble trabajo.',
    rating: 5,
    avatar: '⭐',
  },
  {
    name: 'Diego Hernández',
    console: 'PSP 3000',
    text: 'Le dieron nueva vida a mi PSP. La limpiaron, cambiaron la batería y me cargaron cientos de juegos. Servicio rápido y profesional.',
    rating: 5,
    avatar: '📱',
  },
  {
    name: 'Sofía Torres',
    console: 'Wii',
    text: 'Desbloquearon mi Wii con Homebrew y me prepararon un disco duro con todos los juegos de Wii y GameCube. Mis hijos están felices.',
    rating: 5,
    avatar: '🌟',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#0a0520] to-[#020208]" />
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute inset-0 scanline" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 font-semibold text-sm tracking-widest uppercase">⭐ Testimonios</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Lo que dicen nuestros clientes
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Miles de gamers confían en nosotros. Aquí algunos de sus testimonios.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-gray-900/40 backdrop-blur-sm border border-gray-800/50 hover:border-green-500/30 transition-all"
            >
              <Quote className="w-8 h-8 text-purple-500/30 mb-4" />
              <p className="text-gray-300 leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.console}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
