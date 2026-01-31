import React, { useMemo, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Camera, Sparkles, Calendar, Download, X, Music, Pause, Play, Youtube, ExternalLink } from 'lucide-react';

const MemoryCard = ({ id, date, title, description, color, image, link, onClick }) => (
  <motion.div 
    layoutId={`card-container-${id}`}
    onClick={onClick}
    whileHover={{ y: -10 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer h-full flex flex-col relative"
  >
    <motion.div 
      layoutId={`card-image-${id}`}
      className={`h-48 ${color} flex items-center justify-center relative overflow-hidden`}
    >
      {image ? (
        <>
           <motion.img 
             src={image} 
             alt={title} 
             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
           />
           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
          <Camera className="text-white/80 w-12 h-12" />
        </>
      )}
      
      {/* Eğer link varsa üzerinde ikon göster */}
      {link && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="bg-white/90 p-3 rounded-full shadow-lg text-red-600">
            <Youtube size={32} fill="currentColor" />
          </div>
        </div>
      )}

      <span className="absolute bottom-2 right-2 bg-white/90 text-xs font-bold px-2 py-1 rounded-md shadow-sm text-gray-600">
        {date}
      </span>
    </motion.div>
    <div className="p-6 flex-1">
      <motion.h3 layoutId={`card-title-${id}`} className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
        {title}
        {link && <ExternalLink size={14} className="text-gray-400" />}
      </motion.h3>
      <motion.p layoutId={`card-desc-${id}`} className="text-sm text-gray-500 leading-relaxed">
        {description}
      </motion.p>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const SARKI_YOLU = `${process.env.PUBLIC_URL}/sarki.mp3`;

  useEffect(() => {
    const sesAc = async () => {
      if (audioRef.current) {
        try {
          audioRef.current.volume = 0.4;
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch((error) => {
                console.log("Otomatik oynatma engellendi:", error);
                setIsPlaying(false);
              });
          }
        } catch (err) {
          console.error("Ses hatası:", err);
        }
      }
    };
    const timer = setTimeout(() => sesAc(), 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const bubbles = useMemo(() => {
    return [...Array(10)].map(() => ({
      width: Math.random() * 200 + 50,
      height: Math.random() * 200 + 50,
      top: Math.random() * 100 + "%",
      left: Math.random() * 100 + "%",
      duration: 10 + Math.random() * 10
    }));
  }, []);

  // LİNK EKLEME REHBERİ:
  // Kartlara 'link' özelliği eklersen o adrese gider.
  // Eklemezsen kart büyür (eski hali gibi).
    const memories = [
    { 
      id: 1, 
      date: "DDK", 
      title: "DDK attığın gün", 
      description: "Burda seninle birlikte yaptığımız ilk ciddi kavga tıklarsan izlersin", 
      color: "bg-pink-300",
      image: "/fotograflar/aliceddk.png",
      link:"https://youtu.be/xlXNIGxhjS4",
      
    },
    { 
      id: 2, 
      date: "İlk video", 
      title: "Hatıralar", 
      description: "Sana Hazırladığım ilk video bunu çok istemiştin", 
      color: "bg-blue-300" ,
      image: "/fotograflar/im31age.png",
      link:"https://youtu.be/dSeGP7352Bw"
    },
    { 
      id: 3, 
      date: "Gelecek", 
      title: "Hayallerimiz", 
      description: "KPSS de iyi bi not alman için uğraşımız", 
      color: "bg-purple-300" ,
      image: "/fotograflar/matematik.png"
    },
    { 
      id: 4, 
      date: "Sürpriz", 
      title: "Mutluluk", 
      description: "Gülüşünün dünyalara bedel olduğu andı.", 
      color: "bg-yellow-300",
      image: "/fotograflar/gulus.png"
    },
    { 
      id: 5, 
      date: "Eski Günler", 
      title: "İlk Pack denememdi", 
      description: "Çektiğim en boktan fotoğraftı.", 
      color: "bg-green-300" ,
      image: "/fotograflar/boktan-foto.png"
    },
    { 
      id: 6, 
      date: "Sonsuzluk", 
      title: "Sözümüz", 
      description: "Yıllarca arkadaş kalacaktık sen veya ben bi yere gelip buluşacaktık", 
      color: "bg-red-300" ,
      image: "/fotograflar/bulusma.png"
    },
    { 
      id: 7, 
      date: "Bazılarına göre eğlenceli", 
      title: "Pişmanlık", 
      description: "Bu hayatta değer verdiğim hiçbir kimsenin annesine küfür etmedim bu pişmanlığı bana yaşattığınız için teşekkürler", 
      color: "bg-red-300" ,
      image: "/fotograflar/uzmeyecem.jpg",
      link:"https://youtu.be/VLRFMJZwjOo"
    },
    
  ];

  const handleCardClick = (memory) => {
    if (memory.link) {
      // Eğer link varsa yeni sekmede aç
      window.open(memory.link, '_blank');
    } else {
      // Link yoksa kartı büyüt (modal aç)
      setSelectedId(memory.id);
    }
  };

  const selectedMemory = memories.find(m => m.id === selectedId);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <audio ref={audioRef} loop src={SARKI_YOLU} />

      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all duration-300 group"
      >
        {isPlaying ? (
          <div className="flex items-center gap-2">
            <Pause size={20} className="animate-pulse" />
            <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
              Müziği Durdur
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Music size={20} />
            <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
              Müziği Başlat
            </span>
          </div>
        )}
      </motion.button>

      <header className="relative h-[40vh] flex items-center justify-center bg-primary/10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
           {bubbles.map((style, i) => (
             <motion.div 
               key={i}
               className="absolute rounded-full bg-primary/20 blur-xl"
               style={{
                 width: style.width,
                 height: style.height,
                 top: style.top,
                 left: style.left,
               }}
               animate={{ 
                 y: [0, -100, 0], 
                 x: [0, 50, 0],
                 scale: [1, 1.2, 1]
               }}
               transition={{ duration: style.duration, repeat: Infinity }}
             />
           ))}
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.div
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ type: "spring", duration: 1 }}
             className="inline-block p-4 rounded-full bg-white shadow-xl mb-6"
          >
            <Heart className="text-primary w-12 h-12 fill-current" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground tracking-tight mb-4 drop-shadow-sm">
            Bizim Hikayemiz
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-handwriting">
            Her anı seninle güzeldi, her hatıra seninle değerliydi.
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-16 relative z-0">
        <div className="flex items-center gap-4 mb-12">
          <Sparkles className="text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-800">Anılarımız</h2>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((memory) => (
            <MemoryCard 
              key={memory.id} 
              {...memory} 
              onClick={() => handleCardClick(memory)} 
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-12 rounded-3xl bg-secondary border-2 border-dashed border-primary/30 text-center"
        >
          <Calendar className="w-16 h-16 text-primary/40 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">Daha Fazla Anı Eklenecek...</h3>
          <p className="text-gray-500">
            Bu sayfayı seninle yaşayacağımız en güzel anılarla doldurmak için sabırsızlanıyorum.
          </p>
        </motion.div>
      </main>

      <AnimatePresence>
        {selectedId && selectedMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedId(null)}
            />
            <motion.div 
              layoutId={`card-container-${selectedId}`}
              className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
              >
                <X size={24} />
              </button>
              <motion.div 
                layoutId={`card-image-${selectedId}`}
                className={`relative flex-1 min-h-[300px] ${selectedMemory.color} flex items-center justify-center overflow-hidden`}
              >
                {selectedMemory.image ? (
                   <motion.img 
                     src={selectedMemory.image} 
                     alt={selectedMemory.title} 
                     className="w-full h-full object-contain bg-black/50" 
                   />
                ) : (
                  <Camera className="text-white/80 w-24 h-24" />
                )}
              </motion.div>
              <div className="p-8 bg-white">
                <div className="flex items-center justify-between mb-4">
                   <motion.h3 layoutId={`card-title-${selectedId}`} className="text-3xl font-bold text-gray-900">
                     {selectedMemory.title}
                   </motion.h3>
                   <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                     {selectedMemory.date}
                   </span>
                </div>
                <motion.p layoutId={`card-desc-${selectedId}`} className="text-lg text-gray-600 leading-relaxed">
                  {selectedMemory.description}
                </motion.p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="py-8 text-center text-gray-400 text-sm relative z-10 pb-20">
        <div className="mb-4">
          <Heart className="w-4 h-4 inline-block text-red-400 mx-1 align-middle" /> ile yapıldı
        </div>
        
      </footer>
    </div>
  );
};

export default Portfolio;