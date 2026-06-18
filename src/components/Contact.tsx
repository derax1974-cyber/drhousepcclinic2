import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    console: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', console: '', service: '', message: '' });
  };

  return (
    <section id="contacto" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#080520] to-[#020208]" />
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute inset-0 scanline" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold text-sm tracking-widest uppercase">📞 Contacto</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              ¿Listo para desbloquear tu consola?
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Contáctanos y recibe atención personalizada. Respondemos en minutos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative rounded-3xl overflow-hidden h-64">
              <img
                src="https://images.pexels.com/photos/30547571/pexels-photo-30547571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700"
                alt="Tecnología"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-bold text-2xl">DrHousePcclinic</p>
                <p className="text-gray-300">Tu centro de gaming #1</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: MapPin, title: 'Ubicación', text: 'Centro de la Ciudad, Local 42', color: 'text-red-400' },
                { icon: Phone, title: 'Teléfono / WhatsApp', text: '+56 9 8603 7780', color: 'text-green-400' },
                { icon: Mail, title: 'Email', text: 'derax1974@gmail.com', color: 'text-blue-400' },
                { icon: Clock, title: 'Horario', text: 'Lun - Sáb: 10am - 8pm', color: 'text-amber-400' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-gray-800/50"
                >
                  <item.icon className={`w-5 h-5 ${item.color} mt-0.5 shrink-0`} />
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-gray-400 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/56986037780?text=Hola,%20quiero%20información%20sobre%20desbloqueo%20de%20consolas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold text-lg transition-all hover:scale-[1.02]"
            >
              <MessageCircle className="w-6 h-6" />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-8 rounded-3xl bg-gray-900/40 backdrop-blur-sm border border-gray-800/50"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-300 text-sm font-medium block mb-2">Nombre *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium block mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-300 text-sm font-medium block mb-2">Teléfono</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="+56 9 1234 5678"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium block mb-2">Consola</label>
                  <select
                    value={formData.console}
                    onChange={(e) => setFormData({ ...formData, console: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Selecciona tu consola</option>
                    <option>PlayStation 5</option>
                    <option>PlayStation 4 / PS4 Pro</option>
                    <option>PlayStation 3</option>
                    <option>Xbox Series X/S</option>
                    <option>Xbox One</option>
                    <option>Xbox 360</option>
                    <option>Nintendo Switch</option>
                    <option>Nintendo Wii / Wii U</option>
                    <option>Nintendo 3DS / 2DS</option>
                    <option>PSP</option>
                    <option>PS Vita</option>
                    <option>Otra</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-gray-300 text-sm font-medium block mb-2">Servicio requerido</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">¿Qué necesitas?</option>
                  <option>Desbloqueo de consola</option>
                  <option>Carga de juegos</option>
                  <option>Mantenimiento / Reparación</option>
                  <option>Disco duro con juegos</option>
                  <option>Modificación de hardware</option>
                  <option>Configuración online</option>
                  <option>Otro servicio</option>
                </select>
              </div>
              <div>
                <label className="text-gray-300 text-sm font-medium block mb-2">Mensaje</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Cuéntanos más sobre lo que necesitas..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {submitted ? (
                  '✅ ¡Mensaje Enviado!'
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
