import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Image as ImageIcon } from 'lucide-react';

const mediaItems = [
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/33513532/pexels-photo-33513532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/33513532/pexels-photo-33513532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'PlayStation 5 con DualSense',
    category: 'PlayStation',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/34625042/pexels-photo-34625042.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/34625042/pexels-photo-34625042.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'PS5 Gaming Setup',
    category: 'PlayStation',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/12583098/pexels-photo-12583098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/12583098/pexels-photo-12583098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Control PlayStation Clásico',
    category: 'PlayStation',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/4219929/pexels-photo-4219929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/4219929/pexels-photo-4219929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Control Retro Sony',
    category: 'PlayStation',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/4219882/pexels-photo-4219882.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/4219882/pexels-photo-4219882.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'PlayStation Vintage',
    category: 'PlayStation',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/14629387/pexels-photo-14629387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/14629387/pexels-photo-14629387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Controlador Xbox Elite',
    category: 'Xbox',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/34067678/pexels-photo-34067678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/34067678/pexels-photo-34067678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Mando Xbox Series',
    category: 'Xbox',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/32916985/pexels-photo-32916985.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/32916985/pexels-photo-32916985.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Botones Xbox Detalle',
    category: 'Xbox',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Mandos iluminados',
    category: 'Xbox',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/34482313/pexels-photo-34482313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/34482313/pexels-photo-34482313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Nintendo Switch Portátil',
    category: 'Nintendo',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/17091544/pexels-photo-17091544.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/17091544/pexels-photo-17091544.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Accesorios Nintendo',
    category: 'Nintendo',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/1637439/pexels-photo-1637439.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/1637439/pexels-photo-1637439.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Nintendo NES Clásico',
    category: 'Nintendo',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/1367036/pexels-photo-1367036.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/1367036/pexels-photo-1367036.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Nintendo 3DS',
    category: 'Nintendo',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/4502978/pexels-photo-4502978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/4502978/pexels-photo-4502978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Colección Cartuchos Retro',
    category: 'Retro',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/4219885/pexels-photo-4219885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/4219885/pexels-photo-4219885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Consola Retro Sony',
    category: 'Retro',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/8762849/pexels-photo-8762849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/8762849/pexels-photo-8762849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Setup Retro Gaming',
    category: 'Retro',
  },
  {
    type: 'video' as const,
    src: 'https://videos.pexels.com/video-files/37898563/16079799_3840_2160_25fps.mp4',
    thumb: 'https://images.pexels.com/videos/37898563/arcadian-display-game-gamer-37898563.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Juego Arcade Retro',
    category: 'Retro',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/9071735/pexels-photo-9071735.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/9071735/pexels-photo-9071735.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Gaming con Luces Neón',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/37722338/pexels-photo-37722338.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/37722338/pexels-photo-37722338.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Teclado Mecánico RGB',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/37607989/pexels-photo-37607989.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/37607989/pexels-photo-37607989.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Teclado RGB Neón',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/37657435/pexels-photo-37657435.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/37657435/pexels-photo-37657435.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Escritorio Tech',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Gaming Setup Pro',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/24497392/pexels-photo-24497392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/24497392/pexels-photo-24497392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Configuración Gaming',
    category: 'Setup',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/9128853/pexels-photo-9128853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/9128853/pexels-photo-9128853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Accesorios RGB',
    category: 'Setup',
  },
  {
    type: 'video' as const,
    src: 'https://videos.pexels.com/video-files/37962428/16108325_3840_2160_25fps.mp4',
    thumb: 'https://images.pexels.com/videos/37962428/e-sports-37962428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'E-Sports Gaming',
    category: 'Gaming',
  },
  {
    type: 'video' as const,
    src: 'https://videos.pexels.com/video-files/9068516/9068516-hd_1920_1080_25fps.mp4',
    thumb: 'https://images.pexels.com/videos/9068516/pexels-photo-9068516.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Amigos jugando consola',
    category: 'Gaming',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/9071502/pexels-photo-9071502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/9071502/pexels-photo-9071502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Gaming con amigos',
    category: 'Gaming',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/8652318/pexels-photo-8652318.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/8652318/pexels-photo-8652318.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Sesión de Gaming',
    category: 'Gaming',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/9069312/pexels-photo-9069312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/9069312/pexels-photo-9069312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Multiplayer divertido',
    category: 'Gaming',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/24902948/pexels-photo-24902948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Reparación de placa',
    category: 'Reparación',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/18471553/pexels-photo-18471553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/18471553/pexels-photo-18471553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Circuitos y chips',
    category: 'Reparación',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/7871558/pexels-photo-7871558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    thumb: 'https://images.pexels.com/photos/7871558/pexels-photo-7871558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    title: 'Control desmontado',
    category: 'Reparación',
  },
];

const categories = ['Todos', 'PlayStation', 'Xbox', 'Nintendo', 'Retro', 'Setup', 'Gaming', 'Reparación'];

export default function Gallery() {
  const [filter, setFilter] = useState('Todos');
  const [selectedItem, setSelectedItem] = useState<typeof mediaItems[0] | null>(null);

  const filtered = filter === 'Todos' ? mediaItems : mediaItems.filter((item) => item.category === filter);

  return (
    <section id="galeria" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020208] via-[#080818] to-[#020208]" />
      <div className="absolute inset-0 tech-grid opacity-40" />
      <div className="absolute inset-0 scanline" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-pink-400 font-semibold text-sm tracking-widest uppercase">📸 Galería</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Fotos y Videos
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Explora nuestra colección de consolas, setups, reparaciones y trabajos realizados.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
                filter === cat
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg border-transparent'
                  : 'bg-gray-900/50 text-gray-400 hover:bg-gray-800 hover:text-white border-gray-700/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer border border-gray-800/30 hover:border-purple-500/40 transition-all"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.thumb}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-xs sm:text-sm">{item.title}</p>
                  <p className="text-gray-300 text-xs">{item.category}</p>
                </div>
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-purple-500/80 transition-all">
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </div>
                  </div>
                )}
                {item.type === 'image' && (
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ImageIcon className="w-4 h-4 text-white/70" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedItem(null)}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-5xl w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === 'image' ? (
                <img src={selectedItem.src} alt={selectedItem.title} className="w-full h-auto rounded-2xl" />
              ) : (
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  className="w-full h-auto rounded-2xl"
                />
              )}
              <div className="mt-4 text-center">
                <p className="text-white font-bold text-lg">{selectedItem.title}</p>
                <p className="text-gray-400 text-sm">{selectedItem.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
