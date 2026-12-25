import React from 'react'

// { image, title, category, date, issuer } adalah props yang dikirim dari App.jsx
function CertificateCard({ image, title, category, date, issuer }) {
  return (
    <article className='flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8F7F7] p-3 transition hover:shadow-md'>

      <div className='flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white/70 p-2'>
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

        <h3 className='mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-[#353535]'>
          {title}
        </h3>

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
