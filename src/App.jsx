// LIbrary Eksternal
import './App.css'
import { useState } from 'react';

// Komponen lokal proyek
import Header from './components/Header';
import CertificatePagination from '@/components/CertificatePagination';
import CertificateToolbar from '@/components/CertificateToolbar';
import certificates from './data/certificates';
import CertificateCard from './components/CertificateCard';
import Footer from './components/Footer';


const ITEMS_PER_PAGE = 12;

// Ambil daftar kategori unik secara otomatis dari data certificates
const categories = [...new Set(certificates.map((item) => item.category))];

function App() {
  // 1 state saja untuk filter dropdown ('Unggulan', 'Semua', atau nama kategori)
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset halaman ke 1 setiap kali kategori atau pencarian berubah
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const filteredCertificates = certificates.filter((item) => {
    let matchesCategory = false;

    if (selectedCategory === 'Semua') {
      matchesCategory = true;
    } else if (selectedCategory === 'Unggulan') {
      matchesCategory = item.featured === true;
    } else {
      matchesCategory = item.category === selectedCategory;
    }

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.issuer.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredCertificates.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCertificates = filteredCertificates.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className='flex min-h-screen flex-col'>

      {/*Header Halaman, berisi logo web dan profile*/}
      <Header />

      {/* Bagian utama halaman web, fitur dropdown, pencarian dan card sertifikat */}
      <main className='flex flex-1 flex-col'>
        <CertificateToolbar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          totalResults={filteredCertificates.length}
        />

        {/* Card Sertifikat */}
        <div className='flex w-full flex-1 flex-col border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <section className='mx-auto grid w-full max-w-8xl flex-1 content-start grid-cols-1 gap-4 border-x border-dashed border-[#C8C4C0] px-4 py-6 sm:grid-cols-2 sm:gap-5 sm:px-6 sm:py-8 lg:grid-cols-3 xl:grid-cols-4 min-[2000px]:max-w-screen-2xl min-[2000px]:gap-6'>

            {paginatedCertificates.length === 0 ? (
              <p className='col-span-full py-12 text-center text-sm text-neutral-500'>
                Sertifikat tidak ditemukan.
              </p>
            ) : (
              paginatedCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  image={cert.image}
                  title={cert.title}
                  category={cert.category}
                  date={cert.date}
                  issuer={cert.issuer}
                />
              ))
            )}

          </section>
        </div>

        {/* Menu Paginasi */}
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <section className='mx-auto w-full max-w-8xl border-x border-dashed border-[#C8C4C0] px-4 py-5 sm:px-6 min-[2000px]:max-w-screen-2xl'>
            <CertificatePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
          </section>
        </div>

      </main>

      {/* Bagian Footer */}
      <Footer />
    </div>
  )
}


export default App
