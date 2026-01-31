import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Envelope from '../components/ui/envelope';
import { Heart, Stars } from 'lucide-react';

// Confetti component could be added here, but keeping it simple for now

const LoveLetter = () => {
  const [stage, setStage] = useState('initial'); // initial, reading, decision
  const [noCount, setNoCount] = useState(0);
  const [redBtnPos, setRedBtnPos] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const handleNoteOpen = () => {
    setStage('reading');
  };

  const handleNoClick = () => {
    setNoCount((prev) => prev + 1);
    // Random position offset
    const randomX = (Math.random() - 0.5) * 200; // -100 to 100
    const randomY = (Math.random() - 0.5) * 200; // -100 to 100
    setRedBtnPos({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    navigate('/portfolio');
  };

  // The green button grows with each 'No' click
  const greenScale = 1 + noCount * 0.5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-pink-50 to-secondary/30 flex flex-col items-center justify-center overflow-hidden p-4">
      <AnimatePresence mode="wait">
        {stage === 'initial' && (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 1.5, rotate: 10 }}
            transition={{ duration: 0.8 }}
            className="w-full flex justify-center"
          >
            <Envelope onOpen={handleNoteOpen} />
          </motion.div>
        )}

        {stage === 'reading' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border-2 border-primary/20 flex flex-col items-center text-center relative"
          >
            {/* Decorative tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-primary/30 rotate-2 rounded-sm backdrop-blur-md" />

            <Heart className="text-primary mb-6 animate-pulse" size={40} fill="currentColor" />
            
            <div className="font-handwriting text-lg md:text-xl leading-relaxed text-gray-800 space-y-4">
              <p>
                Bu siteyi daha önce görmüştün. 
              </p>
              <p>
                içeriği artık değişti.
              </p>
              <p>
                Sadece sana ait olan kısımlar kaldı, diğer her şeyi çıkarttım.
              </p>
              <p>
                ben seni onunla hiçbir zaman karıştırmadım ama sen tüm hatalarımı onunla gördün
              </p>
              <p>
                siteye devam etmek istiyorsan yeşil butona bas
              </p>
              <div className="h-4" />
              <p className="text-2xl font-bold text-primary">
               
              </p>
            </div>

            <div className="mt-12 w-full relative h-32 flex items-center justify-center gap-8">
              {/* Yes Button */}
              <motion.button
                style={{ scale: greenScale }}
                onClick={handleYesClick}
                whileHover={{ scale: greenScale * 1.1 }}
                whileTap={{ scale: greenScale * 0.9 }}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg z-10 transition-colors text-nowrap"
              >
                devam et
              </motion.button>

              {/* No Button */}
              <motion.button
                animate={{ x: redBtnPos.x, y: redBtnPos.y }}
                onClick={handleNoClick}
                onMouseEnter={handleNoClick} // Also move on hover for desktop
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg absolute top-1/2 left-[60%] -translate-y-1/2 md:relative md:top-auto md:left-auto md:transform-none"
              >
                siteden çık
              </motion.button>
            </div>

             <p className="text-xs text-muted-foreground mt-8 opacity-50">
            
             </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoveLetter;
