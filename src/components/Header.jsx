import React from 'react'
import logo from '../assets/logo-transparant.png'
import pp from '../assets/pp.png'

function Header() {
  return (
    <header className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <nav className='mx-auto flex w-full max-w-8xl items-center justify-between gap-3 border-x border-dashed border-[#C8C4C0] px-4 py-3.5 sm:px-6 sm:py-4 min-[2000px]:max-w-screen-2xl'>
        {/* logo */}
        <img src={logo} className='w-28 sm:w-34' alt="logo" />

        {/* Menu navigasi */}
        <ul className='flex items-center gap-1 sm:gap-5'>
          <li>
            <a
              href='#sertifikat'
              aria-current='page'
              className='inline-flex items-center rounded-xl border border-[#D4D0CB] bg-[#efecea] px-3.5 py-1.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-[#D8D4D0] sm:px-4 sm:py-2'
            >
              Sertifikat
            </a>
          </li>
          <li>
            <a
              href='#portofolio'
              className='inline-flex items-center rounded-xl border border-transparent px-3.5 py-1.5 text-sm font-medium text-[#5A5A5A] transition-colors hover:bg-[#E6E3E0] hover:text-[#1F1F1F] sm:px-4 sm:py-2'
            >
              Portofolio
            </a>
          </li>
          <li>
            <a
              href='#project'
              className='inline-flex items-center rounded-xl border border-transparent px-3.5 py-1.5 text-sm font-medium text-[#5A5A5A] transition-colors hover:bg-[#E6E3E0] hover:text-[#1F1F1F] sm:px-4 sm:py-2'
            >
              Project
            </a>
          </li>
        </ul>

        <div className='flex items-center gap-2.5 sm:gap-3'>
          {/* photo profile */}
          <img src={pp} className='w-8 rounded-full sm:w-10' alt="photo profile" />

          {/* nama lengkap akun */}
          <span className='text-sm text-[#404040] sm:text-base font-semibold'>Amanda Mahendra</span>
        </div>
      </nav>
    </header>
  )
}

export default Header
