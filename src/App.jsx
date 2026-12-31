// Library Eksternal
import './App.css'
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';

// Komponen lokal proyek
import Header from './components/Header';
import CertificatePagination from '@/components/CertificatePagination';
import CertificateToolbar from '@/components/CertificateToolbar';
import certificates from './data/certificates';
import CertificateCard from './components/CertificateCard';
import CertificateCardSkeleton from './components/CertificateCardSkeleton';
import Footer from './components/Footer';
import { useIsMobile } from './hooks/use-is-mobile';

const ITEMS_PER_PAGE = 20;
const LOADING_DURATION_MS = 450;

// Ambil daftar kategori unik secara otomatis dari data certificates
const categories = [...new Set(certificates.map((item) => item.category))];

function App() {
  const isMobile = useIsMobile();
  // 1 state saja untuk filter dropdown ('Unggulan', 'Semua', atau nama kategori)
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  // Di mobile seluruh animasi dimatikan sehingga card langsung tampil tanpa fase skeleton
  const [isLoading, setIsLoading] = useState(() => !isMobile);
  const loadingTimerRef = useRef(null);

  // Fungsi helper untuk menjalankan fase loading skeleton -> ready state pada daftar card
  const triggerLoading = () => {
    if (loadingTimerRef.current) {
      clearTimeout(loadingTimerRef.current);
    }
    if (isMobile) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    loadingTimerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DURATION_MS);
  };

  // Jalankan animasi loading saat pertama kali datang atau saat refresh halaman (khusus desktop/tablet)
  useEffect(() => {
    if (isMobile) {
      setIsLoading(false);
      return;
    }
    triggerLoading();
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, [isMobile]);

  // Reset halaman ke 1 setiap kali kategori atau pencarian berubah
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Fungsi saat tombol Previous, Next, atau nomor halaman diklik
  const handlePageChange = (newPage) => {
    if (newPage === currentPage) return;

    // 1. Pindah ke halaman baru & jalankan animasi loading cascade skeleton (nonaktif di mobile)
    setCurrentPage(newPage);
    triggerLoading();

    // 2. Gulir layar ke paling atas (instan di mobile, halus di desktop)
    window.scrollTo({
      top: 0,
      behavior: isMobile ? 'auto' : 'smooth',
    });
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
    <MotionConfig reducedMotion={isMobile ? 'always' : 'user'}>
      <div className='flex min-h-screen flex-col overflow-x-clip'>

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

        {/* Card Sertifikat dengan animasi cascade skeleton shimmer (nonaktif di mobile) */}
        <div className='flex w-full flex-1 flex-col border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <div className='mx-auto flex w-full max-w-8xl flex-1 flex-col border-x border-dashed border-[#C8C4C0] px-4 py-6 sm:px-6 sm:py-8 min-[2000px]:max-w-screen-2xl'>
            {isMobile ? (
              <section className='grid w-full flex-1 content-start grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 min-[2000px]:gap-6'>
                {paginatedCertificates.length === 0 ? (
                  <p className='col-span-full py-12 text-center text-sm text-neutral-500'>
                    Sertifikat tidak ditemukan.
                  </p>
                ) : (
                  paginatedCertificates.map((cert) => (
                    <div key={cert.id} className='h-full'>
                      <CertificateCard
                        image={cert.image}
                        title={cert.title}
                        category={cert.category}
                        date={cert.date}
                        issuer={cert.issuer}
                      />
                    </div>
                  ))
                )}
              </section>
            ) : (
              <AnimatePresence mode='wait'>
                {isLoading ? (
                  <motion.section
                    key={`loading-${currentPage}`}
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    aria-label='Memuat sertifikat'
                    className='grid w-full flex-1 content-start grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 min-[2000px]:gap-6'
                  >
                    {Array.from(
                      { length: Math.max(paginatedCertificates.length, 8) },
                      (_, index) => (
                        <CertificateCardSkeleton key={index} index={index} />
                      )
                    )}
                  </motion.section>
                ) : (
                  <motion.section
                    key={`ready-${selectedCategory}-${currentPage}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className='grid w-full flex-1 content-start grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 min-[2000px]:gap-6'
                  >
                    {paginatedCertificates.length === 0 ? (
                      <p className='col-span-full py-12 text-center text-sm text-neutral-500'>
                        Sertifikat tidak ditemukan.
                      </p>
                    ) : (
                      paginatedCertificates.map((cert, index) => (
                        <motion.div
                          key={cert.id}
                          initial={{ opacity: 0, y: 12, scale: 0.985 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: Math.min(index * 0.024, 0.32),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className='h-full'
                        >
                          <CertificateCard
                            image={cert.image}
                            title={cert.title}
                            category={cert.category}
                            date={cert.date}
                            issuer={cert.issuer}
                          />
                        </motion.div>
                      ))
                    )}
                  </motion.section>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Menu Paginasi */}
        <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
          <section className='mx-auto w-full max-w-8xl border-x border-dashed border-[#C8C4C0] px-4 py-5 sm:px-6 min-[2000px]:max-w-screen-2xl'>
            <CertificatePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </section>
        </div>

      </main>

      {/* Bagian Footer */}
      <Footer />
      </div>
    </MotionConfig>
  )
}


export default App
