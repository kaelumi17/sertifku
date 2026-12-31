import { Fragment, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.03,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

function AnimatedDropdown({
  groups = [],
  value,
  onSelect,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Tutup dropdown otomatis saat klik di luar area dropdown atau tekan tombol Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (itemValue) => {
    onSelect?.(itemValue);
    setIsOpen(false);
  };

  return (
    <div
      ref={wrapperRef}
      data-state={isOpen ? 'open' : 'closed'}
      className={`relative inline-block min-w-0 w-full sm:w-44 ${className}`}
    >
      <Button
        type='button'
        variant='outline'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className='flex h-10 w-full cursor-pointer justify-between gap-2 rounded-xl border-[0.5px] bg-[#F8F7F7] px-4'
      >
        <span className='truncate'>{value}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeInOut' }}
          className='shrink-0'
        >
          <ChevronDown className='h-4 w-4' />
        </motion.div>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role='listbox'
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.95 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
            className='absolute top-[calc(100%+0.5rem)] left-0 z-50 w-full min-w-44 overflow-hidden rounded-xl border border-[#d7d2cd] bg-[#F8F7F7] p-1.5 shadow-lg'
          >
            <motion.div
              initial={shouldReduceMotion ? false : 'hidden'}
              animate='visible'
              variants={shouldReduceMotion ? undefined : listVariants}
              className='flex flex-col gap-1'
            >
              {groups.map((group, groupIndex) => (
                <Fragment key={groupIndex}>
                  {groupIndex > 0 && (
                    <div className='-mx-1.5 my-1 h-px bg-[#E3DFDB]' />
                  )}

                  {group.map((option) => {
                    const isSelected = value === option;
                    return (
                      <motion.button
                        key={option}
                        type='button'
                        role='option'
                        aria-selected={isSelected}
                        variants={shouldReduceMotion ? undefined : itemVariants}
                        onClick={() => handleSelect(option)}
                        className={`w-full cursor-pointer rounded-lg px-3 py-1.5 text-left text-sm transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#E6E3E0] font-medium text-[#1F1F1F]'
                            : 'text-[#404040] hover:bg-[#ECEAE7] hover:text-[#1F1F1F]'
                        }`}
                      >
                        {option}
                      </motion.button>
                    );
                  })}
                </Fragment>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AnimatedDropdown;
