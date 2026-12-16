import './App.css'
import logo from './assets/logo-transparant.png'; // import logo agar dapat dimuat pada tag img
import pp from './assets/pp.png'; // import pp agar dapat dimuat

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function App() {

  return (
    <div className='flex min-h-screen flex-col'>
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

      <main className='flex-1 px-5 mb-10'>
          <div className='flex mx-auto max-w-7xl items-center justify-between'>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />} className='py-5 w-36 flex justify-between gap-2 rounded-xl bg-[#F8F7F7] border-[0.5px]'>
              Semua
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6"/></svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>UI/UX Design</DropdownMenuItem>
                <DropdownMenuItem>Full Stack</DropdownMenuItem>
                <DropdownMenuItem>Frontend</DropdownMenuItem>
                <DropdownMenuItem>Backend</DropdownMenuItem>
                <DropdownMenuItem>AI Engineer</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* // tombol pencarian */}
          <form className='w-70 max-w-sm'>
            {/* icon search dan tombol cari */}
            <div className="relative flex items-center rounded-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute left-3 z-10 text-muted-foreground"
                aria-hidden="true"
              >
                <path d="m21 21-4.34-4.34"/>
                <circle cx="11" cy="11" r="8"/>
              </svg>
              <Input
                type="text"
                placeholder='Cari sertifikat...'
                className='h-10 w-full py-2 pl-10 pr-20 bg-[#F8F7F7] border-[0.5px]'
              />
            </div>
          </form>
        </div>

        {/* Card Sertifikat */}
        <section className='mx-auto mt-8 flex  max-w-7xl items-center justify-between gap-4'>

          <article className='flex w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] '>

            <div className='flex-col aspect-[8/5] w-full items-center justify-center bg-[#F8F7F7] p-3 '>
              <img
                src='../public/sertifikat/wordpress/wordpress-development.webp'
                alt='Sertifikat Wordpress Development'
                className='h-full w-full object-contain mb-2'
              />

              <div className='flex justify-between'>
                <div className='flex flex-col font-normal text-[12px] gap-[2px]'>
                  <span className='text-[#004643] font-medium'>Wordpress</span>
                  <span className='text-[#727272] text-[16px] mb-1'>Wordpress Development</span>
                  <span className='text-[#888888]'>Oct 2025</span>
                </div>

                <div className='text-[12px]'>
                  <span className='px-3 py-1 rounded-2xl border border-neutral-200 text-[#004643]'>
                    MySkill
                  </span>
                </div>
              </div>
            </div>

          </article>

        </section>

      </main>

      <footer className='flex justify-center items-center mx-auto w-full items-center bg-[#F8F7F7] h-24'>
        <span className='text-sm'>Built and designed with love by Amanda Mahendra</span>
      </footer>
    </div>
  )
}


export default App
