import React from 'react'
import logo from '../assets/logo-transparant.png'
import pp from '../assets/pp.png'

function Header() {
  return (
    <header className='px-5 py-5'>
              <nav className='mx-auto flex w-full max-w-7xl items-center justify-between mb-5'>
                
                {/* logo */}
                <img src={logo} className='w-34' alt="logo" />
      
                <div className='flex gap-3 items-center'>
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
