import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const consoles = [
  {
    name: 'PlayStation 5',
    image: 'https://images.pexels.com/photos/33513532/pexels-photo-33513532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['Jailbreak', 'Carga de juegos', 'Mantenimiento', 'Cambio pasta térmica'],
    badge: '🔥 Popular',
    color: 'border-blue-500/30',
  },
  {
    name: 'PlayStation 4 / PS4 Pro',
    image: 'https://images.pexels.com/photos/807330/pexels-photo-807330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['HEN / Jailbreak 9.00+', 'Carga de +5000 juegos', 'FPKGs', 'Disco externo'],
    badge: '⭐ Más solicitado',
    color: 'border-purple-500/30',
  },
  {
    name: 'PlayStation 3',
    image: 'https://images.pexels.com/photos/12718852/pexels-photo-12718852.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['CFW Rebug/Ferrox', 'Multiman', 'PS2/PS1 retrocompat.', 'Disco externo'],
    badge: '🎮 Clásico',
    color: 'border-indigo-500/30',
  },
  {
    name: 'Xbox Series X/S',
    image: 'https://images.pexels.com/photos/14629387/pexels-photo-14629387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['Dev Mode', 'Emuladores retro', 'Retroarch', 'Configuración'],
    badge: '🆕 Nuevo',
    color: 'border-green-500/30',
  },
  {
    name: 'Xbox One / 360',
    image: 'https://images.pexels.com/photos/34067678/pexels-photo-34067678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['RGH / JTAG (360)', 'Dev Mode (One)', 'Carga de juegos', 'Mantenimiento'],
    badge: '🎯 Garantizado',
    color: 'border-lime-500/30',
  },
  {
    name: 'Nintendo Switch',
    image: 'https://images.pexels.com/photos/34482313/pexels-photo-34482313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['Atmosphere CFW', 'Carga de juegos', 'Emuladores', 'MicroSD preparada'],
    badge: '🌟 Top ventas',
    color: 'border-red-500/30',
  },
  {
    name: 'Nintendo Wii / Wii U',
    image: 'https://images.pexels.com/photos/17091544/pexels-photo-17091544.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['Homebrew Channel', 'USB Loader GX', 'GameCube desde USB', 'Emuladores N64/SNES'],
    badge: '🕹️ Retro',
    color: 'border-sky-500/30',
  },
  {
    name: 'PSP / PS Vita',
    image: 'https://images.pexels.com/photos/12719133/pexels-photo-12719133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    services: ['CFW PRO / Infinity', 'Enso (Vita)', 'Carga de juegos', 'SD2Vita adaptador'],
    badge: '📱 Portátil',
    color: 'border-violet-500/30',
  },
];

export default function Consoles() {
  return (
    <section id="consolas" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#050515] to-[#020208]" />
      <div className="absolute inset-0 hex-bg" />
      <div className="absolute inset-0 scanline" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm tracking-widest uppercase">🎮 Consolas Compatibles</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Trabajamos con todas las consolas
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            No importa qué consola tengas, nosotros la desbloqueamos, la reparamos y le cargamos los mejores juegos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {consoles.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group rounded-3xl overflow-hidden bg-gray-900/50 backdrop-blur-sm border ${c.color} hover:border-purple-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-2`}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-gray-900/80 backdrop-blur text-white border border-gray-700/50">
                  {c.badge}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-3">{c.name}</h3>
                <ul className="space-y-2">
                  {c.services.map((service, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                      <Check className="w-4 h-4 text-green-400 shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
