import { motion } from 'framer-motion';
import { ChevronDown, Zap, Shield, Gamepad2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
          poster="https://images.pexels.com/videos/17564227/3d-arcadian-cgi-digital-17564227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
        >
          <source src="https://videos.pexels.com/video-files/17564227/uhd_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020208]/80 via-[#020208]/50 to-[#020208]" />
      </div>

      {/* Tech grid overlay */}
      <div className="absolute inset-0 z-[1] tech-grid opacity-60" />
      <div className="absolute inset-0 z-[1] scanline" />

      {/* Animated tech elements */}
      <div className="absolute inset-0 z-[1]">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        {/* Floating circuit dots */}
        <motion.div animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute top-32 right-1/4 w-2 h-2 bg-purple-500/40 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
        <motion.div animate={{ y: [10, -10, 10] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-1/3 left-20 w-1.5 h-1.5 bg-cyan-500/40 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
        <motion.div animate={{ y: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute bottom-1/3 right-20 w-2.5 h-2.5 bg-pink-500/30 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
        <motion.div animate={{ y: [5, -15, 5] }} transition={{ repeat: Infinity, duration: 3.5 }} className="absolute top-2/3 left-1/3 w-1 h-1 bg-purple-400/50 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
      </div>

      {/* Horizontal tech lines */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
        <div className="absolute top-0 bottom-0 left-1/4 w-px bg-gradient-to-b from-transparent via-purple-500/10 to-transparent" />
        <div className="absolute top-0 bottom-0 right-1/4 w-px bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-500/10 border border-purple-500/30 mb-8 glow-border">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">🎮 Servicio Profesional de Consolas</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
            Desbloqueo
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent animated-gradient" style={{ backgroundSize: '200% 200%' }}>
            & Carga de Juegos
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10"
        >
          Expertos en desbloqueo, mantenimiento y carga de juegos para <strong className="text-white">todas las consolas</strong>.
          PlayStation, Xbox, Nintendo, PSP, PS Vita y más. ¡Tu diversión es nuestra prioridad!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#servicios"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Gamepad2 className="w-5 h-5" />
            Ver Servicios
          </a>
          <a
            href="#contacto"
            className="px-8 py-4 rounded-full border-2 border-gray-700 text-gray-300 font-bold text-lg hover:border-purple-500 hover:text-purple-400 transition-all hover:scale-105 flex items-center gap-2 backdrop-blur"
          >
            <Shield className="w-5 h-5" />
            Contactar
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { number: '5000+', label: 'Consolas Desbloqueadas' },
            { number: '10000+', label: 'Juegos Cargados' },
            { number: '8+', label: 'Años de Experiencia' },
            { number: '99%', label: 'Clientes Satisfechos' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-2xl bg-gray-900/30 backdrop-blur-md border border-gray-700/30 glow-card">
              <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Console images strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex justify-center gap-3 mt-16 flex-wrap"
        >
          {[
            'https://images.pexels.com/photos/33513532/pexels-photo-33513532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
            'https://images.pexels.com/photos/34067678/pexels-photo-34067678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
            'https://images.pexels.com/photos/34482313/pexels-photo-34482313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
            'https://images.pexels.com/photos/4219929/pexels-photo-4219929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
            'https://images.pexels.com/photos/1637439/pexels-photo-1637439.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
            'https://images.pexels.com/photos/1367036/pexels-photo-1367036.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=120',
          ].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="consola"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + i * 0.1 }}
              className="w-20 h-14 sm:w-28 sm:h-16 object-cover rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all hover:scale-110 grayscale hover:grayscale-0"
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-8 h-8 text-purple-400/60" />
      </motion.div>
    </section>
  );
}
