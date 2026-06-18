import { motion } from 'framer-motion';
import { MessageCircle, Sparkles, Trophy, Clock, Truck, ShieldCheck } from 'lucide-react';

const features = [
  { icon: Clock, text: 'Servicio Express', sub: 'En el día', color: 'from-purple-500 to-violet-600' },
  { icon: ShieldCheck, text: 'Garantía', sub: 'En todo servicio', color: 'from-cyan-500 to-blue-600' },
  { icon: Truck, text: 'Envíos', sub: 'A todo Chile', color: 'from-green-500 to-emerald-600' },
  { icon: Trophy, text: '8+ Años', sub: 'De experiencia', color: 'from-amber-500 to-orange-600' },
];

export function FeatureStrip() {
  return (
    <section className="relative py-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#020208] via-[#0a0520] to-[#020208]" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-gray-900/40 backdrop-blur-sm border border-gray-800/40 hover:border-purple-500/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">{f.text}</p>
                <p className="text-gray-400 text-xs">{f.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABanner() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-[#0a0520] to-cyan-900/30" />
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute inset-0 scanline" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      {/* Glowing orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-12 h-12 text-purple-400" />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-white to-cyan-400 bg-clip-text text-transparent">
              ¿Tu consola necesita atención?
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Escríbenos ahora y recibe asesoría personalizada. Cotización sin compromiso
            y los mejores precios del mercado. 🎮
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://wa.me/56986037780?text=Hola,%20necesito%20servicio%20para%20mi%20consola"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg shadow-2xl shadow-green-500/30 flex items-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Escribir por WhatsApp
            </motion.a>
            <motion.a
              href="mailto:derax1974@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full border-2 border-purple-500/40 text-purple-300 font-bold text-lg hover:bg-purple-500/10 transition-all backdrop-blur-sm"
            >
              📧 Enviar Email
            </motion.a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-gray-500 text-sm">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-400" /> Garantía incluida</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-cyan-400" /> Respuesta inmediata</span>
            <span className="flex items-center gap-1.5"><Trophy className="w-4 h-4 text-amber-400" /> +5000 clientes</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function SplitBanner() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#080818] to-[#020208]" />
      <div className="absolute inset-0 circuit-bg" />
      <div className="absolute inset-0 scanline" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-3xl overflow-hidden border border-gray-800/50 hover:border-purple-500/30 transition-all"
            style={{ minHeight: 280 }}
          >
            <img
              src="https://images.pexels.com/photos/5303957/pexels-photo-5303957.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700"
              alt="Consola gaming"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 via-purple-900/70 to-transparent" />
            <div className="absolute inset-0 tech-grid opacity-20" />

            <div className="relative z-10 p-8 flex flex-col justify-center h-full" style={{ minHeight: 280 }}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold w-fit mb-4">
                ⚡ SERVICIO RÁPIDO
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                Desbloqueo en el Día
              </h3>
              <p className="text-gray-300 text-sm mb-6 max-w-xs">
                Trae tu consola por la mañana y llévala lista por la tarde. Servicio express disponible.
              </p>
              <a
                href="https://wa.me/56986037780?text=Hola,%20necesito%20servicio%20express%20de%20desbloqueo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 text-white font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-purple-500/30 w-fit"
              >
                <MessageCircle className="w-4 h-4" />
                Agendar Ahora
              </a>
            </div>
          </motion.div>

          {/* Banner 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-3xl overflow-hidden border border-gray-800/50 hover:border-cyan-500/30 transition-all"
            style={{ minHeight: 280 }}
          >
            <img
              src="https://images.pexels.com/photos/9071500/pexels-photo-9071500.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700"
              alt="Control gaming"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/90 via-cyan-900/70 to-transparent" />
            <div className="absolute inset-0 tech-grid opacity-20" />

            <div className="relative z-10 p-8 flex flex-col justify-center h-full" style={{ minHeight: 280 }}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-bold w-fit mb-4">
                🎮 CATÁLOGO COMPLETO
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                +10,000 Juegos
              </h3>
              <p className="text-gray-300 text-sm mb-6 max-w-xs">
                El catálogo más completo para todas las consolas. Últimos lanzamientos y clásicos retro incluidos.
              </p>
              <a
                href="https://wa.me/56986037780?text=Hola,%20quiero%20ver%20el%20catálogo%20de%20juegos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-cyan-500/30 w-fit"
              >
                <MessageCircle className="w-4 h-4" />
                Ver Catálogo
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom triple mini banners */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            {
              emoji: '🔧',
              title: 'Reparación HDMI',
              desc: 'Puerto HDMI dañado? Lo reparamos',
              gradient: 'from-pink-900/60 to-gray-900/60',
              border: 'border-pink-500/20 hover:border-pink-500/40',
              img: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
            },
            {
              emoji: '💾',
              title: 'SSD + Juegos',
              desc: 'Disco SSD preparado listo para jugar',
              gradient: 'from-emerald-900/60 to-gray-900/60',
              border: 'border-emerald-500/20 hover:border-emerald-500/40',
              img: 'https://images.pexels.com/photos/18471553/pexels-photo-18471553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
            },
            {
              emoji: '🕹️',
              title: 'Emuladores Retro',
              desc: 'SNES, N64, GBA, PS1, Sega y más',
              gradient: 'from-amber-900/60 to-gray-900/60',
              border: 'border-amber-500/20 hover:border-amber-500/40',
              img: 'https://images.pexels.com/photos/4502978/pexels-photo-4502978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=400',
            },
          ].map((mini, i) => (
            <motion.a
              key={i}
              href="https://wa.me/56986037780?text=Hola,%20quiero%20información"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden border ${mini.border} transition-all hover:scale-[1.02]`}
              style={{ minHeight: 140 }}
            >
              <img
                src={mini.img}
                alt={mini.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${mini.gradient}`} />
              <div className="relative z-10 p-5 flex flex-col justify-center h-full" style={{ minHeight: 140 }}>
                <span className="text-2xl mb-2">{mini.emoji}</span>
                <h4 className="text-white font-bold text-base">{mini.title}</h4>
                <p className="text-gray-400 text-xs mt-1">{mini.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
