import React from 'react'

// Komponen UI
import { Input } from "@/components/ui/input";
import AnimatedDropdown from "@/components/ui/animated-dropdown";
import { CountAnimation } from "@/components/ui/count-animation";


function certificateToolbar({
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalResults,}) {
  const dropdownGroups = [
    ['Semua', 'Unggulan'],
    categories,
  ];

  return (
    <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <div className='mx-auto flex w-full max-w-8xl flex-col items-stretch justify-between gap-3 border-x border-dashed border-[#C8C4C0] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4 min-[2000px]:max-w-screen-2xl'>
        {/* Menu filter dropdown + info jumlah sertifikat */}
        <div className='flex items-center justify-between gap-3 sm:justify-start'>
          <AnimatedDropdown
            groups={dropdownGroups}
            value={selectedCategory}
            onSelect={onCategoryChange}
            className='flex-1 sm:w-44 sm:flex-none'
          />

          <span className='shrink-0 text-xs text-[#727272] sm:text-sm'>
            <CountAnimation number={totalResults} /> sertifikat
          </span>
        </div>

        {/* Input pencarian */}
        <form onSubmit={(e) => e.preventDefault()} className='w-full sm:w-64 md:w-72'>
          <div className='relative flex items-center rounded-xl'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='18'
              height='18'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='pointer-events-none absolute left-3 z-10 text-muted-foreground'
              aria-hidden='true'
            >
              <path d='m21 21-4.34-4.34' />
              <circle cx='11' cy='11' r='8' />
            </svg>
            <Input
              type='text'
              placeholder='Cari sertifikat...'
              value={searchQuery}
              onChange={onSearchChange}
              className='h-10 w-full border-[0.5px] bg-[#F8F7F7] py-2 pl-10 pr-4'
            />
          </div>
        </form>
      </div>
    </div>
  )
}

export default certificateToolbar
