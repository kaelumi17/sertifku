import { useEffect } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

function CountAnimation({ number, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(shouldReduceMotion ? number : 0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (shouldReduceMotion) {
      count.set(number);
      return;
    }

    const controls = animate(count, number, {
      duration: 0.55,
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [count, number, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <span className={`inline-block tabular-nums ${className}`}>
        {number}
      </span>
    );
  }

  return (
    <motion.span className={`inline-block tabular-nums ${className}`}>
      {rounded}
    </motion.span>
  );
}

export { CountAnimation };
export default CountAnimation;
