import React from 'react'

// { image, title, category, date, issuer } adalah props yang dikirim dari App.jsx
function CertificateCard({ image, title, category, date, issuer }) {
  return (
    /* Border solid tipis (1px) dengan kontras halus & rapi */
    <article className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7d2cd] bg-[#F8F7F7] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-[#9E9A96] hover:shadow-md'>

      {/* Pakai aspect-[16/9] agar tinggi gambar ikut menyesuaikan proporsi lebar card: ~186px di layar 2K dan lebih ringkas (~140-155px) di 1080p ke bawah */}
      <div className='flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-white/80 p-2'>
        <img
          src={image}
          alt={title}
          className='h-full w-full object-contain'
        />
      </div>

      <div className='mt-3 flex flex-1 flex-col'>
        <span className='text-[11px] font-medium text-[#004643]'>
          {category}
        </span>

        {/* line-clamp-2 + min-h menjaga tinggi judul selalu konsisten antar baris */}
        <h3 className='mt-0.5 line-clamp-2 min-h-[2.45rem] text-sm font-medium leading-snug text-[#353535]'>
          {title}
        </h3>

        <div className='mt-auto flex items-center justify-between gap-2 pt-3 text-[11px]'>
          <span className='shrink-0 text-[#888888]'>{date}</span>
          <span className='truncate rounded-2xl border border-[#D4D0CC] bg-white px-2.5 py-0.5 text-[#004643]'>
            {issuer}
          </span>
        </div>
      </div>
    </article>
  )
}

export default CertificateCard
