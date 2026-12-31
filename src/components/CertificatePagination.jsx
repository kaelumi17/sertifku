import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

function CertificatePagination({ currentPage, totalPages, onPageChange }) {
  const handlePrevious = (e) => {
    e.preventDefault();
    onPageChange(Math.max(1, currentPage - 1));
  };

  const handleNext = (e) => {
    e.preventDefault();
    onPageChange(Math.min(totalPages, currentPage + 1));
  };

  return (
    <div className='w-full border-dashed border-[#C8C4C0] px-0 sm:px-6 lg:px-10 xl:px-14'>
      <section className='mx-auto w-full max-w-8xl border-dashed border-[#C8C4C0] px-0 py-0 sm:px-6 sm:py-5 min-[2000px]:max-w-screen-2xl'>
        <Pagination className='text-[#353535]'>
          <PaginationContent className='flex-wrap justify-center gap-y-1'>
            <PaginationItem>
              <PaginationPrevious
                href='#'
                onClick={handlePrevious}
                className={
                  currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                }
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              return (
                <PaginationItem key={page}>
                  <PaginationLink
                    href='#'
                    isActive={currentPage === page}
                    onClick={(e) => {
                      e.preventDefault();
                      onPageChange(page);
                    }}
                    className={currentPage === page ? 'bg-[#F8F7F7]' : 'cursor-pointer'}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              );
            })}

            <PaginationItem>
              <PaginationNext
                href='#'
                onClick={handleNext}
                className={
                  currentPage === totalPages
                    ? 'pointer-events-none opacity-50'
                    : 'cursor-pointer'
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>
    </div>
  );
}

export default CertificatePagination;