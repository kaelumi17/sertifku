import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const MorphingDialogContext = createContext(null);

function useMorphingDialog() {
  const context = useContext(MorphingDialogContext);
  if (!context) {
    throw new Error('useMorphingDialog must be used inside <MorphingDialog>');
  }
  return context;
}

const defaultTransition = {
  type: 'spring',
  bounce: 0.05,
  duration: 0.35,
};

function MorphingDialog({ children, transition = defaultTransition }) {
  const [isOpen, setIsOpen] = useState(false);
  const uniqueId = useId();
  const triggerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const contextValue = useMemo(
    () => ({ isOpen, setIsOpen, uniqueId, triggerRef, shouldReduceMotion }),
    [isOpen, uniqueId, shouldReduceMotion]
  );

  return (
    <MorphingDialogContext.Provider value={contextValue}>
      <MotionConfig transition={shouldReduceMotion ? { duration: 0 } : transition}>
        {children}
      </MotionConfig>
    </MorphingDialogContext.Provider>
  );
}

function MorphingDialogTrigger({ children, className = '', style }) {
  const { isOpen, setIsOpen, uniqueId, triggerRef, shouldReduceMotion } = useMorphingDialog();

  const handleClick = () => {
    setIsOpen(true);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <motion.article
      ref={triggerRef}
      layoutId={shouldReduceMotion ? undefined : `dialog-${uniqueId}`}
      role='button'
      tabIndex={0}
      aria-haspopup='dialog'
      aria-expanded={isOpen}
      aria-controls={`morphing-dialog-content-${uniqueId}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={style}
      className={`cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      {children}
    </motion.article>
  );
}

function MorphingDialogContainer({ children }) {
  const { isOpen, setIsOpen, uniqueId, triggerRef, shouldReduceMotion } = useMorphingDialog();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, setIsOpen, triggerRef]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence initial={false} mode='sync'>
      {isOpen && (
        <>
          {/* Latar belakang gelap blur dengan animasi fade (instan di mobile) */}
          <motion.div
            key={`backdrop-${uniqueId}`}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: 'easeOut' }}
            onClick={() => setIsOpen(false)}
            className='fixed inset-0 z-50 bg-black/45 backdrop-blur-[4px]'
            aria-hidden='true'
          />

          {/* Wrapper posisi dialog di tengah layar */}
          <div
            onClick={() => setIsOpen(false)}
            className='fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6'
          >
            {children}
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

function MorphingDialogContent({ children, className = '', style }) {
  const { uniqueId, shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.div
      layoutId={shouldReduceMotion ? undefined : `dialog-${uniqueId}`}
      id={`morphing-dialog-content-${uniqueId}`}
      role='dialog'
      aria-modal='true'
      aria-labelledby={`morphing-dialog-title-${uniqueId}`}
      onClick={(e) => e.stopPropagation()}
      style={style}
      className={`relative max-h-[90vh] w-full overflow-y-auto ${className}`}
    >
      {children}
    </motion.div>
  );
}

function MorphingDialogImageFrame({ children, className = '' }) {
  const { uniqueId, shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.div
      layoutId={shouldReduceMotion ? undefined : `dialog-image-frame-${uniqueId}`}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MorphingDialogTitle({ children, className = '' }) {
  const { uniqueId, shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.h3
      layoutId={shouldReduceMotion ? undefined : `dialog-title-${uniqueId}`}
      layout={shouldReduceMotion ? false : 'position'}
      id={`morphing-dialog-title-${uniqueId}`}
      className={className}
    >
      {children}
    </motion.h3>
  );
}

function MorphingDialogSubtitle({ children, className = '' }) {
  const { uniqueId, shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.span
      layoutId={shouldReduceMotion ? undefined : `dialog-subtitle-${uniqueId}`}
      layout={shouldReduceMotion ? false : 'position'}
      className={className}
    >
      {children}
    </motion.span>
  );
}

function MorphingDialogDescription({ children, className = '' }) {
  const { shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, delay: 0.06, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MorphingDialogClose({ className = '' }) {
  const { setIsOpen, shouldReduceMotion } = useMorphingDialog();

  return (
    <motion.button
      type='button'
      aria-label='Tutup preview sertifikat'
      onClick={() => setIsOpen(false)}
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: 'easeOut' }}
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4D0CC] bg-white/95 text-[#353535] shadow-xs transition-colors hover:bg-[#ECEAE7] ${className}`}
    >
      <X className='h-4 w-4' />
    </motion.button>
  );
}

export {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogImageFrame,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogClose,
};
