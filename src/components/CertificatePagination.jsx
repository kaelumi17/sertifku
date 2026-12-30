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
    <div className='w-full border-b border-dashed border-[#C8C4C0] px-3 sm:px-6 lg:px-10 xl:px-14'>
      <section className='mx-auto w-full max-w-8xl border-x border-dashed border-[#C8C4C0] px-4 py-5 sm:px-6 min-[2000px]:max-w-screen-2xl'>
        <Pagination className='text-[#353535]'>
          <PaginationContent>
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