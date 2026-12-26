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
import { useState } from 'react';

const certificates = [
  {
    id: 1,
    image: '/sertifikat/wordpress/wordpress-development.webp',
    title: 'Wordpress Development',
    category: 'Wordpress',
    date: 'Oct 2025',
    issuer: 'MySkill',
  },
  {
    id: 2,
    image: '/sertifikat/ai-engineer/ai-engineer.webp',
    title: 'AI Engineer',
    category: 'AI Engineer',
    date: 'Jul 2026',
    issuer: 'IBM x Dicoding',
  },
  {
    id: 3,
    image: '/sertifikat/fullstack/Belajar Back-End Pemula dengan JavaScript.webp',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    category: 'Full-Stack',
    date: 'Nov 2026',
    issuer: 'Dicoding',
  },
  {
    id: 4,
    image: '/sertifikat/fullstack/Belajar Dasar AI.webp',
    title: 'Belajar Dasar AI',
    category: 'Full-Stack',
    date: 'Aug 2026',
    issuer: 'Dicoding',
  },
  {
    id: 5,
    image: '/sertifikat/fullstack/Belajar Dasar Git dengan GitHub.webp',
    title: 'Belajar Dasar Git dengan GitHub',
    category: 'Full-Stack',
    date: 'Aug 2026',
    issuer: 'Dicoding',
  },
  {
    id: 6,
    image: '/sertifikat/fullstack/Belajar Dasar Pemrograman JavaScript.webp',
    title: 'Belajar Dasar Pemrograman JavaScript',
    category: 'Full-Stack',
    date: 'Sep 2026',
    issuer: 'Dicoding',
  },
  {
    id: 7,
    image: '/sertifikat/fullstack/Belajar Dasar Pemrograman Web.webp',
    title: 'Belajar Dasar Pemrograman Web',
    category: 'Full-Stack',
    date: 'Sep 2026',
    issuer: 'Dicoding',
  },
  {
    id: 8,
    image: '/sertifikat/fullstack/Belajar Fundamental Aplikasi Web dengan React.webp',
    title: 'Belajar Fundamental Aplikasi Web dengan React',
    category: 'Full-Stack',
    date: 'Okt 2026',
    issuer: 'Dicoding',
  },
  {
    id: 9,
    image: '/sertifikat/fullstack/Belajar Membuat Aplikasi Web dengan React.webp',
    title: 'Belajar Membuat Aplikasi Web dengan React',
    category: 'Full-Stack',
    date: 'Sep 2026',
    issuer: 'Dicoding',
  },
  {
    id: 10,
    image: '/sertifikat/fullstack/Belajar Membuat Front-End Web untuk Pemula.webp',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    category: 'Full-Stack',
    date: 'Sep 2026',
    issuer: 'Dicoding',
  },
  {
    id: 11,
    image: '/sertifikat/fullstack/Memulai Dasar Pemrograman untuk Menjadi Pengembang.webp',
    title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software',
    category: 'Full-Stack',
    date: 'Aug 2026',
    issuer: 'Dicoding',
  },
  {
    id: 12,
    image: '/sertifikat/fullstack/Pengenalan ke Logika Pemrograman (Programming Logic 101).webp',
    title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)',
    category: 'Full-Stack',
    date: 'Aug 2026',
    issuer: 'Dicoding',
  },
];

function App() {

  // selectedCategory = nilai kategori yang sedang aktif saat ini (awalnya 'Semua')
  // setSelectedCategory = fungsi untuk mengubah nilai selectedCategory
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Jika kategori 'Semua', pakai seluruh data certificates.
  // Jika bukan, saring hanya item yang category-nya sama persis dengan selectedCategory.
  const filteredCertificates = selectedCategory === 'Semua' 
  ? certificates
  : certificates.filter((item) => item.category === selectedCategory);

  return (
      <div className='flex min-h-screen flex-col'>

      {/*Header Halaman, berisi logo web dan profile*/}
      <Header />

      {/* Bagian utama halaman web, fitur dropdown, pencarian dan card sertifikat */}
      <main className='flex flex-1 flex-col'>
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <div className='mx-auto flex w-full max-w-8xl flex-col items-stretch justify-between gap-3 border-x border-dashed border-[#C8C4C0] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4 min-[2000px]:max-w-screen-2xl'>
            
            {/* Menu filter dropdown*/}
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />} className='cursor-pointer flex h-10 w-full justify-between gap-2 rounded-xl border-[0.5px] bg-[#F8F7F7] px-4 sm:w-36'>
                {selectedCategory}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => setSelectedCategory('Semua')}>Semua</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedCategory('UI/UX Design')}>UI/UX Design</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedCategory('Full-Stack')}>Full-Stack</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedCategory('Wordpress')}>Wordpress</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedCategory('AI Engineer')}>AI Engineer</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* // tombol pencarian */}
            <form className='w-full sm:w-64 md:w-72'>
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
                  className='h-10 w-full border-[0.5px] bg-[#F8F7F7] py-2 pl-10 pr-4'
                />
              </div>
            </form>
          </div>
        </div>

        {/* Card Sertifikat */}
        <div className='flex w-full flex-1 flex-col border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <section className='mx-auto grid w-full max-w-8xl flex-1 content-start grid-cols-1 gap-4 border-x border-dashed border-[#C8C4C0] px-4 py-6 sm:grid-cols-2 sm:gap-5 sm:px-6 sm:py-8 lg:grid-cols-3 xl:grid-cols-4 min-[2000px]:max-w-screen-2xl min-[2000px]:gap-6'>

            {filteredCertificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                image={cert.image}
                title={cert.title}
                category={cert.category}
                date={cert.date}
                issuer={cert.issuer}
              />
            ))}

          </section>
        </div>

        {/* Menu Paginasi */}
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <section className='mx-auto w-full max-w-8xl border-x border-dashed border-[#C8C4C0] px-4 py-5 sm:px-6 min-[2000px]:max-w-screen-2xl'>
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

      {/* Bagian Footer */}
      <Footer />
      </div>
  )
}


export default App
