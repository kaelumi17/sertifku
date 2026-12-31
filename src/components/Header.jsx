import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo-transparant.png'
import pp from '../assets/pp.png'

const navTabs = [
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'project', label: 'Project' },
]

function Header() {
  const [activeTab, setActiveTab] = useState('sertifikat')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const headerRef = useRef(null)

  // Tutup hamburger menu saat klik di luar header atau tekan tombol Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  const handleMobileTabClick = (tabId) => {
    setActiveTab(tabId)
    setIsMobileMenuOpen(false)
  }

  return (
    <header ref={headerRef} className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <div className='mx-auto w-full max-w-8xl border-x border-dashed border-[#C8C4C0] min-[2000px]:max-w-screen-2xl'>
        <nav className='flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4'>
          {/* logo dengan animasi shiny (otomatis nonaktif di mobile via CSS) */}
          <a
            href="/"
            aria-label='Halaman Utama'
            className='relative inline-block w-28 shrink-0 cursor-pointer sm:w-34'
          >
            <img src={logo} className='block w-full' alt="logo" />
            <span
              aria-hidden='true'
              style={{
                WebkitMaskImage: `url(${logo})`,
                maskImage: `url(${logo})`,
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
              }}
              className='logo-shiny-overlay pointer-events-none absolute inset-0'
            />
          </a>

          {/* Menu navigasi desktop dengan animasi spring bubble (Framer Motion) */}
          <ul className='hidden items-center gap-1 sm:gap-5 md:flex'>
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id

              return (
                <li key={tab.id}>
                  <button
                    type='button'
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                    className={`relative inline-flex cursor-pointer items-center rounded-xl px-3.5 py-1.5 text-sm font-medium outline-ring transition-colors focus-visible:outline-2 sm:px-4 sm:py-2 ${isActive
                        ? 'text-[#1F1F1F]'
                        : 'text-[#5A5A5A] hover:bg-[#E6E3E0] hover:text-[#1F1F1F]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId='bubble'
                        className='absolute inset-0 z-0 rounded-xl border border-[#D4D0CB] bg-[#efecea]'
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className='relative z-10'>{tab.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Profil akun desktop */}
          <div className='hidden shrink-0 cursor-pointer md:block'>
            <a href="/" className='flex items-center gap-2.5 sm:gap-3'>
              <img src={pp} className='w-8 rounded-full border-2 sm:w-10' alt="photo profile" />
              <span className='text-sm font-semibold text-[#404040] sm:text-base'>Amanda Mahendra</span>
            </a>
          </div>

          {/* Tombol Hamburger Menu khusus mobile (< 768px) */}
          <button
            type='button'
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMobileMenuOpen}
            aria-controls='mobile-nav-menu'
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className='inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#D4D0CB] bg-[#F8F7F7] text-[#353535] md:hidden'
          >
            {isMobileMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
          </button>
        </nav>

        {/* Panel Hamburger Menu mobile (< 768px) tanpa animasi */}
        {isMobileMenuOpen && (
          <div
            id='mobile-nav-menu'
            className='border-t border-dashed border-[#C8C4C0] bg-[#F8F7F7]/80 px-4 py-3 md:hidden'
          >
            <ul className='flex flex-col gap-1.5'>
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.id

                return (
                  <li key={tab.id}>
                    <button
                      type='button'
                      onClick={() => handleMobileTabClick(tab.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex w-full cursor-pointer items-center rounded-xl px-3.5 py-2.5 text-left text-sm font-medium ${isActive
                          ? 'border border-[#D4D0CB] bg-[#efecea] text-[#1F1F1F]'
                          : 'border border-transparent text-[#5A5A5A] active:bg-[#E6E3E0]'
                        }`}
                    >
                      {tab.label}
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* Profil akun di dalam hamburger menu mobile */}
            <div className='mt-3 border-t border-dashed border-[#D4D0CC] pt-3'>
              <a
                href='/'
                onClick={() => setIsMobileMenuOpen(false)}
                className='flex items-center gap-3 rounded-xl px-2 py-1.5'
              >
                <img src={pp} className='w-9 rounded-full border-2' alt='photo profile' />
                <span className='text-sm font-semibold text-[#404040]'>Amanda Mahendra</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
