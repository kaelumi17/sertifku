import React from 'react'

function Footer() {
  return (
    <footer className='w-full bg-[#F8F7F7] px-4 sm:px-6'>
      {/* Meneruskan garis border vertikal dashed kiri-kanan sampai bagian paling bawah halaman */}
      <div className='mx-auto flex h-24 w-full max-w-screen-2xl items-center justify-center border-x border-dashed border-[#C8C4C0] px-5'>
        <span className='text-sm'>Built and designed with love by <span className='text-[#353535]'><b> Amanda Mahendra </b></span></span>
      </div>
    </footer>
  )
}

export default Footer
