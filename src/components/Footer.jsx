import React from 'react'

function Footer() {
  return (
    <footer className='w-full bg-[#F8F7F7] px-3 sm:px-6 lg:px-10 xl:px-14'>
      {/* Meneruskan garis border vertikal dashed kiri-kanan sampai bagian paling bawah halaman */}
      <div className='mx-auto flex h-20 w-full max-w-8xl items-center justify-center border-x border-dashed border-[#C8C4C0] px-4 text-center sm:h-24 sm:px-6 min-[2000px]:max-w-screen-2xl'>
        <span className='text-xs sm:text-sm'>Built and designed with love by <span className='text-[#353535]'><b> Amanda Mahendra </b></span></span>
      </div>
    </footer>
  )
}

export default Footer
