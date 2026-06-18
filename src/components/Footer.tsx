import { Gamepad2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t border-gray-800/50">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] to-[#0a0a15]" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                DrHousePcclinic
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tu centro de confianza para desbloqueo, mantenimiento y carga de juegos en todas las consolas.
              Más de 8 años de experiencia nos respaldan.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {['Desbloqueo de Consolas', 'Carga de Juegos', 'Mantenimiento', 'Reparación', 'Disco Duro Externo', 'Modificación Hardware'].map(
                (s) => (
                  <li key={s}>
                    <a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      {s}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Consoles */}
          <div>
            <h4 className="text-white font-bold mb-4">Consolas</h4>
            <ul className="space-y-2">
              {['PlayStation 5 / PS4 / PS3', 'Xbox Series / One / 360', 'Nintendo Switch', 'Nintendo Wii / Wii U', 'PSP / PS Vita', 'Nintendo 3DS / 2DS'].map(
                (c) => (
                  <li key={c}>
                    <a href="#consolas" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      {c}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>📍 Centro de la Ciudad, Local 42</li>
              <li>📞 +56 9 8603 7780</li>
              <li>✉️ derax1974@gmail.com</li>
              <li>🕐 Lun - Sáb: 10am - 8pm</li>
            </ul>
            <div className="flex gap-3 mt-4">
              {['Facebook', 'Instagram', 'TikTok'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-gray-800/80 hover:bg-purple-600 flex items-center justify-center transition-colors text-gray-400 hover:text-white text-xs font-bold border border-gray-700/50"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 DrHousePcclinic. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-purple-400 transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
