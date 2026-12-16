import React from 'react'

// { image } adalah props (titipan alamat gambar yang dikirim dari App.jsx)
function CertificateCard({image, title, category, date, issuer}) {
  return (
    <article className='flex w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] '>

        <div className='flex-col aspect-[8/5] w-full items-center justify-center bg-[#F8F7F7] p-3 '>
            <img
                src={image}
                alt='Sertifikat'
                className='h-full w-full object-contain mb-2'
            />

            <div className='flex justify-between'>
                <div className='flex flex-col font-normal text-[12px] gap-[2px]'>
                  <span className='text-[#004643] font-medium'>{category}</span>
                  <span className='text-[#727272] text-[16px] mb-1'>{title}</span>
                  <span className='text-[#888888]'>{date}</span>
                </div>

                <div className='text-[12px]'>
                  <span className='px-3 py-1 rounded-2xl border border-neutral-200 text-[#004643]'>
                    {issuer}
                  </span>
                </div>
              </div>
            </div>

    </article>
  )
}

export default CertificateCard
