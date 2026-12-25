import React from 'react'
import logo from '../assets/logo-transparant.png'
import pp from '../assets/pp.png'

function Header() {
  return (
    /* Border horizontal dashed tipis penuh selebar layar di bagian bawah header */
    <header className='w-full border-b border-dashed border-[#C8C4C0] px-4 sm:px-6'>
      {/* Border vertikal dashed tipis di sisi kiri & kanan container max-w-7xl agar sejajar dengan section di bawahnya */}
      <nav className='mx-auto flex w-full max-w-screen-2xl items-center justify-between border-x border-dashed border-[#C8C4C0] px-6 py-4'>
        {/* logo */}
        <img src={logo} className='w-34' alt="logo" />

        <div className='flex items-center gap-3'>
          {/* photo profile */}
          <img src={pp} className='w-10 rounded-full' alt="photo profile" />

          {/* nama lengkap akun */}
          <span className='text-[#404040]'>Amanda Mahendra</span>
        </div>
      </nav>
    </header>
  )
}

export default Header
