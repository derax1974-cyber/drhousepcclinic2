import { motion } from 'framer-motion';
import { MessageCircle, Unlock, Wrench, Download, HardDrive, Cpu, Wifi, Check } from 'lucide-react';

const serviceList = [
  {
    icon: Unlock,
    name: 'Desbloqueo de Consolas',
    items: ['PS3 / PS4 / PS5', 'Xbox 360 / One / Series', 'Nintendo Switch / Wii / 3DS', 'PSP / PS Vita'],
    color: 'from-purple-500 to-violet-600',
    image: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
  {
    icon: Download,
    name: 'Carga de Juegos',
    items: ['Catálogo completo por consola', 'Últimos lanzamientos', 'Clásicos y retro', 'DLCs incluidos'],
    color: 'from-cyan-500 to-blue-600',
    image: 'https://images.pexels.com/photos/8762849/pexels-photo-8762849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
  {
    icon: Wrench,
    name: 'Mantenimiento y Reparación',
    items: ['Limpieza interna profunda', 'Cambio de pasta térmica', 'Reparación HDMI / lectora', 'Diagnóstico gratuito'],
    color: 'from-pink-500 to-rose-600',
    image: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
  {
    icon: HardDrive,
    name: 'Disco Duro / SSD con Juegos',
    items: ['Preparado para conectar y jugar', 'Organizado por categorías', 'Compatible con tu consola', 'Portadas y carátulas'],
    color: 'from-emerald-500 to-green-600',
    image: 'https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
  {
    icon: Cpu,
    name: 'Modificación de Hardware',
    items: ['Instalación de SSD interno', 'Chips mod profesionales', 'LEDs y mods estéticos', 'Ampliación de almacenamiento'],
    color: 'from-amber-500 to-orange-600',
    image: 'https://images.pexels.com/photos/18471553/pexels-photo-18471553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
  {
    icon: Wifi,
    name: 'Configuración y Soporte',
    items: ['Configuración online', 'Emuladores retro', 'RetroArch / Homebrew', 'Soporte post-servicio'],
    color: 'from-indigo-500 to-purple-600',
    image: 'https://images.pexels.com/photos/9128853/pexels-photo-9128853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=400',
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#0a0a1a] to-[#020208]" />
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute inset-0 scanline" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-semibold text-sm tracking-widest uppercase">💰 Servicios y Precios</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Valores a consultar
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Cada consola y servicio tiene un precio personalizado. Contáctanos para recibir una cotización
            sin compromiso adaptada a lo que necesitas.
          </p>

          {/* CTA principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-8 inline-flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="https://wa.me/56986037780?text=Hola,%20quiero%20cotizar%20un%20servicio%20para%20mi%20consola"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105 flex items-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Cotizar por WhatsApp
            </a>
            <a
              href="#contacto"
              className="px-8 py-4 rounded-full border-2 border-gray-700 text-gray-300 font-bold text-lg hover:border-purple-500 hover:text-purple-400 transition-all hover:scale-105 backdrop-blur"
            >
              Formulario de Contacto
            </a>
          </motion.div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceList.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-gray-900/40 backdrop-blur-sm border border-gray-800/50 hover:border-purple-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50 group-hover:opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                <div className={`absolute bottom-4 left-4 flex items-center gap-3`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-base">{service.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <ul className="space-y-2 mb-5">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300 text-sm">
                      <Check className="w-4 h-4 text-green-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                  <p className="text-purple-300 font-bold text-sm">💬 Precio a consultar</p>
                  <p className="text-gray-500 text-xs mt-1">Depende del modelo y estado</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-purple-900/20 via-gray-900/40 to-cyan-900/20 border border-gray-800/50 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">¿No sabes qué servicio necesitas?</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            No te preocupes, escríbenos con el modelo de tu consola y lo que quieres lograr.
            Te asesoramos sin compromiso y te damos el mejor precio. 🎮
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/56986037780?text=Hola,%20necesito%20asesoría%20para%20mi%20consola"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold transition-all hover:scale-105 flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp: +56 9 8603 7780
            </a>
            <span className="text-gray-500">ó</span>
            <a
              href="mailto:derax1974@gmail.com"
              className="px-6 py-3 rounded-full bg-gray-800 hover:bg-gray-700 text-white font-bold transition-all hover:scale-105"
            >
              📧 derax1974@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
