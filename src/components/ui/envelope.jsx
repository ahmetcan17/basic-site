import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const Envelope = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isNotePulled, setIsNotePulled] = useState(false);

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleNoteClick = (e) => {
    e.stopPropagation();
    if (isOpen && !isNotePulled) {
      setIsNotePulled(true);
      setTimeout(() => {
        onOpen(); // Trigger the full screen view
      }, 800); // Wait for animation
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-[60vh] w-full perspective-1000">
      {/* Floating Heart above */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          y: [0, -10, 0] 
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
        className="mb-12 z-20 text-primary drop-shadow-lg"
      >
        <Heart fill="currentColor" size={80} />
      </motion.div>

      {/* Envelope Container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-[300px] h-[200px] cursor-pointer group"
        onClick={handleEnvelopeClick}
      >
        {/* Envelope Body (Back) */}
        <div className="absolute inset-0 bg-primary/80 rounded-b-lg shadow-2xl" />

        {/* The Letter/Note inside */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ 
            y: isOpen ? (isNotePulled ? -300 : -100) : 0,
            zIndex: isNotePulled ? 50 : 1
          }}
          transition={{ 
            duration: isNotePulled ? 0.8 : 0.5, 
            delay: isOpen ? 0.2 : 0,
            ease: "easeInOut"
          }}
          className="absolute left-4 right-4 top-4 bottom-4 bg-white shadow-sm flex items-center justify-center border border-gray-100"
          onClick={handleNoteClick}
        >
          <div className="text-xs text-gray-400 font-handwriting p-4 text-center">
            {isNotePulled ? "" : "Bir notun var... (Çek beni)"}
            {!isNotePulled && isOpen && (
              <motion.div 
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="mt-2 text-primary"
              >
                ↑
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Envelope Pocket (Front) - The visible pocket holding the letter */}
        <div 
          className="absolute bottom-0 left-0 w-full h-[120px] bg-primary z-10 shadow-lg"
          style={{ 
            clipPath: 'polygon(0 0, 50% 40%, 100% 0, 100% 100%, 0 100%)',
            background: 'linear-gradient(to bottom, hsl(345 80% 65%), hsl(345 80% 60%))'
          }}
        >
          {/* Inner border effect for depth */}
          <div className="absolute inset-0 bg-black/10" style={{ clipPath: 'polygon(0 0, 50% 40%, 100% 0, 100% 2px, 50% 42%, 0 2px)' }} />
        </div>

        {/* Envelope Flap (Top) */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isOpen ? 180 : 0, zIndex: isOpen ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 w-full h-[100px] origin-top z-20 pointer-events-none"
        >
             <svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
                <path d="M0 0 L150 100 L300 0 Z" fill="hsl(345 80% 62%)" />
            </svg>
        </motion.div>
      </motion.div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-muted-foreground text-sm font-medium tracking-wide"
      >
        {!isOpen ? "Zarfa dokun..." : "Notu yukarı çek..."}
      </motion.p>
    </div>
  );
};

export default Envelope;
