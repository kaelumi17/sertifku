import React from 'react'
import logo from '../assets/logo-transparant.png'
import pp from '../assets/pp.png'

function Header() {
  return (
    /* Padding luar responsif (lg:px-10 xl:px-14) menjaga ruang napas kiri-kanan di layar 1080p & laptop */
    <header className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      {/* max-w-7xl untuk 1080p ke bawah agar tidak mepet, dan melebar ke max-w-screen-2xl saat layar 2K (>=2000px) */}
      <nav className='mx-auto flex w-full max-w-8xl items-center justify-between gap-3 border-x border-dashed border-[#C8C4C0] px-4 py-3.5 sm:px-6 sm:py-4 min-[2000px]:max-w-screen-2xl'>
        {/* logo */}
        <img src={logo} className='w-28 sm:w-34' alt="logo" />

        <div className='flex items-center gap-2.5 sm:gap-3'>
          {/* photo profile */}
          <img src={pp} className='w-8 rounded-full sm:w-10' alt="photo profile" />

          {/* nama lengkap akun */}
          <span className='text-sm text-[#404040] sm:text-base'>Amanda Mahendra</span>
        </div>
      </nav>
    </header>
  )
}

export default Header
