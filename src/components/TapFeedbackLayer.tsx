import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface TapPulse {
  id: number;
  x: number;
  y: number;
}

/**
 * Renders a lightweight compositor-only crimson crosshair ripple whenever a user
 * taps or clicks anywhere on the page, providing immediate tactile visual feedback.
 */
export const TapFeedbackLayer: React.FC = () => {
  const [pulses, setPulses] = useState<TapPulse[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let nextId = 1;
    const timeouts: number[] = [];

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const id = nextId++;
      const x = e.clientX;
      const y = e.clientY;

      setPulses((prev) => [...prev.slice(-4), { id, x, y }]);

      const tid = window.setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 460);
      timeouts.push(tid);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timeouts.forEach((tid) => window.clearTimeout(tid));
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {pulses.map((pulse) => (
          <motion.div
            key={pulse.id}
            initial={{ opacity: 0.9, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: pulse.x,
              top: pulse.y,
              marginLeft: -22,
              marginTop: -22,
              width: 44,
              height: 44,
            }}
            className="fixed rounded-full border-2 border-[#E23D55]/75 bg-[#FF8290]/15 flex items-center justify-center"
          >
            <span className="w-2 h-2 rounded-full bg-[#E23D55]/80" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
