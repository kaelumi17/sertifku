import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function Footer() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <footer className='w-full bg-[#F8F7F7] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <div className='mx-auto flex h-20 w-full max-w-8xl items-center justify-center border-x border-dashed border-[#C8C4C0] px-4 text-center sm:h-24 sm:px-6 min-[2000px]:max-w-screen-2xl'>
        <span className='text-xs leading-relaxed text-[#555555] sm:text-sm sm:leading-normal'>
          Built and designed with love by{' '}
          {shouldReduceMotion ? (
            <span className='font-bold text-[#004643]'>Amanda Mahendra</span>
          ) : (
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #004643, #0F766E, #0D9488, #004643)',
                backgroundSize: '300% 100%',
              }}
              className='inline-block bg-clip-text font-bold text-transparent'
            >
              Amanda Mahendra
            </motion.span>
          )}
        </span>
      </div>
    </footer>
  )
}

export default Footer
