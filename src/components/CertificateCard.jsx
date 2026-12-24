import React from 'react'

// { image, title, category, date, issuer } adalah props yang dikirim dari App.jsx
function CertificateCard({ image, title, category, date, issuer }) {
  return (
    /* PERUBAHAN 1:
       - Menghapus lebar manual (sm:w-[...] lg:w-[...]) karena lebar kolom sekarang diatur otomatis oleh Grid di App.jsx
       - Menambahkan h-full & flex-col agar setiap card memiliki tinggi penuh yang sama rata dalam satu baris
       - Memindahkan background (#F8F7F7) dan padding (p-3) langsung ke <article> agar struktur lebih rapi */
    <article className='flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8F7F7] p-3 transition hover:shadow-md'>

      {/* PERUBAHAN 2:
          - Memisahkan wadah gambar dari teks (sebelumnya aspect-[8/5] membungkus gambar + teks sekaligus sehingga card terlalu tinggi)
          - Mengunci tinggi wadah gambar ke h-36 (144px) agar gambar sedikit lebih kecil, proporsional, dan seragam di semua card */}
      <div className='flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white/70 p-2'>
        <img
          src={image}
          /* PERUBAHAN 3: Mengubah alt menjadi dinamis sesuai judul sertifikat untuk aksesibilitas yang lebih baik */
          alt={title}
          className='h-full w-full object-contain'
        />
      </div>

      {/* PERUBAHAN 4:
          - Menggunakan flex-1 dan flex-col agar area teks mengisi sisa ruang card secara merata */}
      <div className='mt-3 flex flex-1 flex-col'>
        <span className='text-[11px] font-medium text-[#004643]'>
          {category}
        </span>

        {/* PERUBAHAN 5:
            - Menambahkan line-clamp-2 agar judul panjang dibatasi maksimal 2 baris sehingga tinggi card tetap seragam
            - Menyesuaikan ukuran font (text-sm) dan warna agar lebih proporsional untuk layout 4 kolom */}
        <h3 className='mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-[#353535]'>
          {title}
        </h3>

        {/* PERUBAHAN 6:
            - Menambahkan mt-auto agar tanggal dan badge issuer selalu terdorong ke bagian paling bawah card (sejajar di semua card)
            - Menambahkan shrink-0 dan whitespace-nowrap pada badge issuer agar teks seperti "IBM x Dicoding" tidak pecah ke 2 baris */}
        <div className='mt-auto flex items-center justify-between gap-2 pt-3 text-[11px]'>
          <span className='text-[#888888]'>{date}</span>
          <span className='shrink-0 whitespace-nowrap rounded-2xl border border-neutral-200 bg-white px-2.5 py-0.5 text-[#004643]'>
            {issuer}
          </span>
        </div>
      </div>
    </article>
  )
}

export default CertificateCard
