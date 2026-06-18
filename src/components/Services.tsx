import { motion } from 'framer-motion';
import { Unlock, Wrench, Download, Cpu, HardDrive, Wifi } from 'lucide-react';

const services = [
  {
    icon: Unlock,
    title: 'Desbloqueo de Consolas',
    description: 'Desbloqueamos todas las consolas del mercado: PS3, PS4, PS5, Xbox 360, Xbox One, Xbox Series, Nintendo Switch, Wii, Wii U, PSP, PS Vita, 3DS y más.',
    color: 'from-purple-500 to-violet-600',
    features: ['CFW / HEN / Jailbreak', 'Chips modulares', 'Actualización segura', 'Sin riesgo de baneo'],
    image: 'https://images.pexels.com/photos/12583098/pexels-photo-12583098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
  {
    icon: Download,
    title: 'Carga de Juegos',
    description: 'Miles de juegos disponibles para cargar en tu consola desbloqueada. Catálogo completo con los títulos más populares y clásicos.',
    color: 'from-cyan-500 to-blue-600',
    features: ['Catálogo extenso', 'Últimas novedades', 'Juegos retro y clásicos', 'DLCs y actualizaciones'],
    image: 'https://images.pexels.com/photos/4502978/pexels-photo-4502978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
  {
    icon: Wrench,
    title: 'Mantenimiento y Reparación',
    description: 'Servicio técnico profesional: limpieza interna, cambio de pasta térmica, reparación de puertos HDMI, lectoras y componentes internos.',
    color: 'from-pink-500 to-rose-600',
    features: ['Limpieza profunda', 'Pasta térmica', 'Reparación de puertos', 'Cambio de lectora'],
    image: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
  {
    icon: Cpu,
    title: 'Modificación de Hardware',
    description: 'Instalación de chips, cambio de discos duros a SSD, ampliación de almacenamiento y mejoras de rendimiento para tu consola.',
    color: 'from-amber-500 to-orange-600',
    features: ['Instalación de SSD', 'Chips mod', 'Ampliación de RAM', 'LED personalizados'],
    image: 'https://images.pexels.com/photos/18471553/pexels-photo-18471553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
  {
    icon: HardDrive,
    title: 'Disco Duro Externo',
    description: 'Preparamos discos duros externos con juegos listos para conectar y jugar. Compatible con múltiples consolas.',
    color: 'from-emerald-500 to-green-600',
    features: ['USB listo para usar', 'Múltiples consolas', 'Organización por género', 'Portadas incluidas'],
    image: 'https://images.pexels.com/photos/34625042/pexels-photo-34625042.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
  {
    icon: Wifi,
    title: 'Configuración Online',
    description: 'Configuración de servidores privados, DNS personalizados y todo lo necesario para jugar online en consolas modificadas.',
    color: 'from-indigo-500 to-purple-600',
    features: ['Servidores privados', 'DNS personalizados', 'Juego en red local', 'Soporte remoto'],
    image: 'https://images.pexels.com/photos/9071735/pexels-photo-9071735.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#0a0a1a] to-[#020208]" />
      <div className="absolute inset-0 circuit-bg" />
      <div className="absolute inset-0 scanline" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold text-sm tracking-widest uppercase">⚡ Nuestros Servicios</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Todo lo que tu consola necesita
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ofrecemos servicios completos para todas las consolas del mercado.
            Desde desbloqueo hasta mantenimiento preventivo y correctivo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl bg-gray-900/40 backdrop-blur-sm border border-gray-800/50 hover:border-purple-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden"
            >
              {/* Image header */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-5 leading-relaxed text-sm">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {feature}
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
