import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: '¿El desbloqueo puede dañar mi consola?',
    answer: 'No. Utilizamos métodos seguros y probados que no dañan el hardware de tu consola. Además, ofrecemos garantía en todos nuestros servicios para tu tranquilidad.',
  },
  {
    question: '¿Cuánto tiempo tarda el desbloqueo?',
    answer: 'El tiempo varía según la consola. Generalmente entre 30 minutos y 2 horas. En casos especiales que requieran reparación de hardware, puede tomar hasta 24 horas.',
  },
  {
    question: '¿Puedo jugar online después del desbloqueo?',
    answer: 'Depende de la consola y el método utilizado. En algunas consolas es posible jugar online con precauciones especiales. Te asesoramos sobre la mejor opción para tu caso.',
  },
  {
    question: '¿Qué consolas pueden desbloquearse?',
    answer: 'Trabajamos con PlayStation (PS3, PS4, PS5), Xbox (360, One, Series X/S), Nintendo (Switch, Wii, Wii U, 3DS), PSP, PS Vita y consolas retro como SNES, N64, Sega, entre otras.',
  },
  {
    question: '¿Ofrecen garantía?',
    answer: 'Sí, todos nuestros servicios incluyen garantía. Si algo falla, lo reparamos sin costo adicional. La duración de la garantía depende del servicio realizado.',
  },
  {
    question: '¿Cómo funciona la carga de juegos?',
    answer: 'Contamos con un catálogo extenso de juegos. Tú eliges los que quieras o podemos recomendarte los mejores según tus gustos. Los juegos se instalan en el disco interno o externo de la consola.',
  },
  {
    question: '¿Cuánto cuesta el servicio?',
    answer: 'Los precios varían según la consola y el servicio. Contáctanos por WhatsApp al +56 9 8603 7780 o por email a derax1974@gmail.com para recibir una cotización personalizada sin compromiso.',
  },
  {
    question: '¿Reparan consolas que no encienden?',
    answer: 'Sí, realizamos diagnóstico y reparación de todo tipo de fallas: no enciende, pantalla azul, HDMI dañado, lectora, sobrecalentamiento, etc. Consulta nuestro servicio de mantenimiento.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#0a0a1a] to-[#020208]" />
      <div className="absolute inset-0 circuit-bg" />
      <div className="absolute inset-0 scanline" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm tracking-widest uppercase">❓ FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Preguntas Frecuentes
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Resolvemos tus dudas más comunes sobre nuestros servicios.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-gray-800/50 overflow-hidden bg-gray-900/30 backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-800/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-purple-400 shrink-0" />
                  <span className="text-white font-semibold">{faq.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-gray-400 leading-relaxed pl-14">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
