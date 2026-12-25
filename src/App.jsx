import './App.css'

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

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import CertificateCard from './components/CertificateCard';

import Header from './components/Header';

import Footer from './components/Footer';

function App() {

  return (
    <div className='flex min-h-screen flex-col'>

      <Header />

      <main className='flex flex-1 flex-col'>
        {/* Section Filter & Pencarian: dibingkai garis dashed horizontal penuh & vertikal kiri-kanan */}
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-4 sm:px-6'>
          <div className='mx-auto flex w-full max-w-screen-2xl flex-wrap items-center justify-between gap-4 border-x border-dashed border-[#C8C4C0] px-6 py-4'>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />} className='py-5 w-36 flex justify-between gap-2 rounded-xl bg-[#F8F7F7] border-[0.5px]'>
                Semua
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem>UI/UX Design</DropdownMenuItem>
                  <DropdownMenuItem>Full Stack</DropdownMenuItem>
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
                  <path d="m21 21-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
                <Input
                  type="text"
                  placeholder='Cari sertifikat...'
                  className='h-10 w-full py-2 pl-10 pr-20 bg-[#F8F7F7] border-[0.5px]'
                />
              </div>
            </form>
          </div>
        </div>

        {/* Card Sertifikat: dibingkai garis dashed kiri-kanan & garis bawah penuh */}
        <div className='flex w-full flex-1 flex-col border-b border-dashed border-[#C8C4C0] px-4 sm:px-6'>
          <section className='mx-auto grid w-full max-w-screen-2xl flex-1 content-start grid-cols-1 gap-6 border-x border-dashed border-[#C8C4C0] px-6 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>

            <CertificateCard
              image='/sertifikat/wordpress/wordpress-development.webp'
              title='Wordpress Development'
              category='Wordpress'
              date='Oct 2025'
              issuer='MySkill' />

            <CertificateCard
              image='/sertifikat/ai-engineer/ai-engineer.webp'
              title='AI Engineer'
              category='Artificial Intelligence'
              date='Jul 2026'
              issuer='IBM x Dicoding'
            />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Back-End Pemula dengan JavaScript.webp'
              title='Belajar Back-End Pemula dengan JavaScript'
              category='Full-Stack'
              date='Nov 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Dasar AI.webp'
              title='Belajar Dasar AI'
              category='Full-Stack'
              date='Aug 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Dasar Git dengan GitHub.webp'
              title='Belajar Dasar Git dengan GitHub'
              category='Full-Stack'
              date='Aug 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Dasar Pemrograman JavaScript.webp'
              title='Belajar Dasar Pemrograman JavaScript'
              category='Full-Stack'
              date='Sep 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Dasar Pemrograman Web.webp'
              title='Belajar Dasar Pemrograman Web'
              category='Full-Stack'
              date='Sep 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Fundamental Aplikasi Web dengan React.webp'
              title='Belajar Fundamental Aplikasi Web dengan React'
              category='Full-Stack'
              date='Okt 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Membuat Aplikasi Web dengan React.webp'
              title='Belajar Membuat Aplikasi Web dengan React'
              category='Full-Stack'
              date='Sep 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Belajar Membuat Front-End Web untuk Pemula.webp'
              title='Belajar Membuat Front-End Web untuk Pemula'
              category='Full-Stack'
              date='Sep 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Memulai Dasar Pemrograman untuk Menjadi Pengembang.webp'
              title='Memulai Dasar Pemrograman untuk Menjadi Pengembang'
              category='Full-Stack'
              date='Aug 2026'
              issuer='Dicoding' />

            <CertificateCard
              image='/sertifikat/fullstack/Pengenalan ke Logika Pemrograman (Programming Logic 101).webp'
              title='Pengenalan ke Logika Pemrograman (Programming Logic 101)'
              category='Full-Stack'
              date='Aug 2026'
              issuer='Dicoding' />

          </section>
        </div>

        {/* Section Pagination: meneruskan garis dashed kiri-kanan & garis pemisah menuju footer */}
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-4 sm:px-6'>
          <section className='mx-auto w-full max-w-screen-2xl border-x border-dashed border-[#C8C4C0] px-5 py-5'>
            <Pagination className='text-[#353535]'>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive className='bg-[#F8F7F7]'>1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </section>
        </div>

      </main>

      <Footer />

    </div>
  )
}


export default App
