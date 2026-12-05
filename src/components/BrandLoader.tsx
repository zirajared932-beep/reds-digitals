import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandLoaderProps {
  onComplete?: () => void;
}

export const BrandLoader: React.FC<BrandLoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 600);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="reds-brand-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17121A]"
          aria-label="Loading REDS DIGITALS"
          role="status"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-3 rounded-2xl shadow-lg border border-white/15"
            >
              <img
                src="/src/assets/images/reds_digitals_emblem.png"
                alt=""
                aria-hidden="true"
                className="w-16 h-16 object-contain mix-blend-multiply select-none"
              />
            </motion.div>
            <div className="flex flex-col items-center gap-2">
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-white">
                REDS DIGITALS
              </span>
              <div className="w-28 h-[2px] bg-white/15 overflow-hidden rounded-full">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-[#E23D55]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
