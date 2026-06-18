import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function NeonBanner() {
  return (
    <section className="relative py-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#020208]" />

      {/* Animated neon lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent w-full"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent w-full"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
          {/* Left animated text */}
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"
              style={{
                textShadow: '0 0 20px rgba(139,92,246,0.5), 0 0 40px rgba(6,182,212,0.3)',
                WebkitTextStroke: '0.5px rgba(139,92,246,0.3)',
              }}
            >
              DrHousePcclinic
            </motion.span>
            <div className="hidden sm:block w-px h-8 bg-gradient-to-b from-purple-500/50 to-cyan-500/50" />
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {['PS4', 'PS5', 'SWITCH', 'XBOX', 'PSP', 'WII'].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, type: 'spring' }}
                  className="px-3 py-1 rounded-lg bg-gray-800/80 border border-gray-700/50 text-gray-300 text-xs font-bold hover:border-purple-500/50 hover:text-purple-300 transition-all cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Right CTA */}
          <motion.a
            href="https://wa.me/56986037780?text=Hola,%20quiero%20cotizar%20un%20servicio"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="shrink-0 px-6 py-2.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-green-500/20"
          >
            <MessageCircle className="w-4 h-4" />
            Cotiza Gratis
          </motion.a>
        </div>
      </div>
    </section>
  );
}
