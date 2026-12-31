import React from 'react'
import { ExternalLink } from 'lucide-react'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogImageFrame,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogClose,
} from '@/components/ui/morphing-dialog'

// { image, title, category, date, issuer } adalah props yang dikirim dari App.jsx
function CertificateCard({ image, title, category, date, issuer }) {
  return (
    <MorphingDialog
      transition={{
        type: 'spring',
        bounce: 0.05,
        duration: 0.35,
      }}
    >
      {/* Tampilan Card di Grid */}
      <MorphingDialogTrigger className='group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#d7d2cd] bg-[#F7F6F5] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'>
        <MorphingDialogImageFrame className='relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-white/80 p-2'>
          <img
            src={image}
            alt={title}
            className='h-full w-full object-contain transition-transform duration-300 ease-out md:group-hover:scale-[1.07]'
          />
        </MorphingDialogImageFrame>

        <div className='mt-3 flex flex-1 flex-col'>
          <MorphingDialogSubtitle className='text-[11px] font-medium text-[#004643]'>
            {category}
          </MorphingDialogSubtitle>

          {/* line-clamp-2 + min-h menjaga tinggi judul selalu konsisten antar baris */}
          <MorphingDialogTitle className='mt-0.5 line-clamp-2 min-h-[2.45rem] text-sm font-medium leading-snug text-[#353535]'>
            {title}
          </MorphingDialogTitle>

          <div className='mt-auto flex items-center justify-between gap-2 pt-3 text-[11px]'>
            <span className='shrink-0 text-[#888888]'>{date}</span>
            <span className='truncate rounded-2xl border border-[#D4D0CC] bg-white px-2.5 py-0.5 text-[#004643]'>
              {issuer}
            </span>
          </div>
        </div>
      </MorphingDialogTrigger>

      {/* Dialog Preview yang berubah bentuk (morph) saat Card diklik */}
      <MorphingDialogContainer>
        <MorphingDialogContent className='max-w-3xl overflow-hidden rounded-2xl border border-[#d7d2cd] bg-[#F7F6F5] p-3.5 shadow-2xl sm:p-5'>
          <MorphingDialogClose className='absolute top-3 right-3 z-20 sm:top-4 sm:right-4' />

          <MorphingDialogImageFrame className='flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#E5E1DD] bg-white p-2 sm:p-3'>
            <img
              src={image}
              alt={title}
              className='max-h-[52vh] w-full object-contain sm:max-h-[65vh]'
            />
          </MorphingDialogImageFrame>

          <div className='mt-3.5 flex flex-col sm:mt-4'>
            <MorphingDialogSubtitle className='text-xs font-medium text-[#004643]'>
              {category}
            </MorphingDialogSubtitle>

            <MorphingDialogTitle className='mt-1 text-base font-semibold leading-snug text-[#262626] sm:text-lg'>
              {title}
            </MorphingDialogTitle>

            <MorphingDialogDescription className='mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#D4D0CC] pt-3 text-xs sm:text-sm'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='rounded-2xl border border-[#D4D0CC] bg-white px-3 py-1 font-medium text-[#004643]'>
                  {issuer}
                </span>
                <span className='text-[#727272]'>Diterbitkan {date}</span>
              </div>

              <a
                href={image}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#D4D0CC] bg-white px-3 py-2 text-xs font-medium text-[#353535] transition-colors hover:bg-[#ECEAE7] sm:w-auto sm:py-1.5'
              >
                Buka ukuran penuh
                <ExternalLink className='h-3.5 w-3.5' />
              </a>
            </MorphingDialogDescription>
          </div>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}

export default CertificateCard
