import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CelebrationAnimationProps {
  show: boolean;
  message?: string;
  points?: number;
  onComplete?: () => void;
}

const COLORS = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
}

export const CelebrationAnimation: React.FC<CelebrationAnimationProps> = ({
  show,
  message = '🎉 Milestone Complete!',
  points,
  onComplete,
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (show) {
      const newParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1,
      }));
      setParticles(newParticles);
      const timer = setTimeout(() => {
        onComplete?.();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-3 h-3 rounded-sm"
              style={{
                left: `${p.x}%`,
                top: '0%',
                backgroundColor: p.color,
                rotate: p.rotation,
                scale: p.scale,
              }}
              animate={{
                y: ['0vh', '110vh'],
                x: [`0px`, `${(Math.random() - 0.5) * 200}px`],
                rotate: [p.rotation, p.rotation + 720],
                opacity: [1, 0.8, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 1,
                ease: 'easeIn',
                delay: Math.random() * 0.5,
              }}
            />
          ))}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl px-12 py-8 text-center pointer-events-auto border border-yellow-300 dark:border-yellow-600">
              <div className="text-5xl mb-3">🎉</div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{message}</p>
              {points && (
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold text-yellow-500"
                >
                  +{points} pts
                </motion.p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
