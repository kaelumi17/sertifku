import React from 'react'

// Komponen UI
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


function certificateToolbar({
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalResults,}) {
  return (
    <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <div className='mx-auto flex w-full max-w-8xl flex-col items-stretch justify-between gap-3 border-x border-dashed border-[#C8C4C0] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4 min-[2000px]:max-w-screen-2xl'>
        {/* Menu filter dropdown + info jumlah sertifikat */}
        <div className='flex flex-wrap items-center gap-3'>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant='outline' />}
              className='flex h-10 w-full cursor-pointer justify-between gap-2 rounded-xl border-[0.5px] bg-[#F8F7F7] px-4 sm:w-40'
            >
              {selectedCategory}
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='lucide lucide-chevron-down preview-icon'
              >
                <path d='m6 9 6 6 6-6' />
              </svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => onCategoryChange('Semua')}
                  className={selectedCategory === 'Semua' ? 'bg-accent font-medium' : ''}
                >
                  Semua
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onCategoryChange('Unggulan')}
                  className={selectedCategory === 'Unggulan' ? 'bg-accent font-medium' : ''}
                >
                  Unggulan
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {categories.map((category) => (
                  <DropdownMenuItem
                    key={category}
                    onClick={() => onCategoryChange(category)}
                    className={selectedCategory === category ? 'bg-accent font-medium' : ''}
                  >
                    {category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <span className='text-xs text-[#727272] sm:text-sm'>
            {totalResults} sertifikat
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
              onChange={(e) => onSearchChange(e.target.value)}
              className='h-10 w-full border-[0.5px] bg-[#F8F7F7] py-2 pl-10 pr-4'
            />
          </div>
        </form>
      </div>
    </div>
  )
}

export default certificateToolbar
