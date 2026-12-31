import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const gradientThemes = [
  {
    text: 'from-[#004643] via-[#0F766E] to-[#14B8A6]',
    cursor: 'bg-[#0F766E]',
  },
  {
    text: 'from-[#059669] via-[#0D9488] to-[#0284C7]',
    cursor: 'bg-[#0D9488]',
  },
];

function TypewriterLoop({
  leadText = '',
  morphingText = ['Amanda Mahendra'],
  typingSpeed = 85,
  deletingSpeed = 50,
  pauseDuration = 2000,
  className = '',
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = morphingText[wordIndex % morphingText.length] || '';
  const currentTheme = gradientThemes[colorIndex % gradientThemes.length];

  useEffect(() => {
    let timer;

    if (!isDeleting && displayedText.length < currentWord.length) {
      // Sedang mengetik huruf satu per satu
      timer = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayedText.length === currentWord.length) {
      // Jeda sebentar setelah selesai mengetik sebelum mulai menghapus
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && displayedText.length > 0) {
      // Sedang menghapus huruf satu per satu
      timer = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && displayedText.length === 0) {
      // Selesai menghapus: pindah ke kata berikutnya & ganti warna gradient
      timer = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % morphingText.length);
        setColorIndex((prev) => (prev + 1) % gradientThemes.length);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [
    currentWord,
    deletingSpeed,
    displayedText,
    isDeleting,
    morphingText.length,
    pauseDuration,
    typingSpeed,
  ]);

  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-1.5 ${className}`}>
      {/* Teks pembuka tetap statis (tidak ikut berubah warna) */}
      {leadText && <span className='text-[#555555]'>{leadText}</span>}

      {/* Hanya teks ini yang diketik berulang dan berubah warna gradient */}
      <span className='inline-flex items-center'>
        <motion.span
          key={colorIndex}
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ backgroundSize: '200% auto' }}
          className={`bg-gradient-to-r bg-clip-text font-bold text-transparent ${currentTheme.text}`}
        >
          {displayedText}
        </motion.span>

        {/* Kursor berkedip di ujung teks */}
        <motion.span
          aria-hidden='true'
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 0.85,
            repeat: Infinity,
            times: [0, 0.5, 0.5, 1],
          }}
          className={`ml-0.5 inline-block h-[1.1em] w-[2px] rounded-full ${currentTheme.cursor}`}
        />
      </span>
    </span>
  );
}

export default TypewriterLoop;
