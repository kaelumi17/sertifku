import { motion } from 'framer-motion';

function CertificateCardSkeleton({ index = 0 }) {
  // Sedikit jeda per card supaya gelombang shimmer mengalir berurutan (cascade)
  const shimmerDelay = `${Math.min(index * 40, 320)}ms`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: Math.min(index * 0.018, 0.2),
        ease: 'easeOut',
      }}
      style={{ '--shimmer-delay': shimmerDelay }}
      className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7d2cd] bg-[#F7F6F5] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
      aria-hidden='true'
    >
      {/* Skeleton area gambar sertifikat (rasio 16:9 sama persis dengan CertificateCard) */}
      <div className='skeleton-shimmer aspect-[16/9] w-full rounded-xl' />

      {/* Skeleton area teks */}
      <div className='mt-3 flex flex-1 flex-col'>
        {/* Kategori */}
        <div className='skeleton-shimmer h-3 w-20 rounded-full' />

        {/* Judul 2 baris */}
        <div className='mt-1.5 min-h-[2.45rem] space-y-1.5'>
          <div className='skeleton-shimmer h-3.5 w-11/12 rounded-md' />
          <div className='skeleton-shimmer h-3.5 w-2/3 rounded-md' />
        </div>

        {/* Tanggal & badge penerbit */}
        <div className='mt-auto flex items-center justify-between gap-2 pt-3'>
          <div className='skeleton-shimmer h-3 w-14 rounded-full' />
          <div className='skeleton-shimmer h-5 w-20 rounded-2xl' />
        </div>
      </div>
    </motion.div>
  );
}

export default CertificateCardSkeleton;
