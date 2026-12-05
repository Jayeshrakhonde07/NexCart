import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ pageHandler, page, dynamicPage }) => {
  if (!dynamicPage || dynamicPage <= 1) {
    return null;
  }

  const getPages = () => {
    const pages = [];
    const maxVisible = 5;

    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(dynamicPage, start + maxVisible - 1);

    start = Math.max(1, end - maxVisible + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const buttonBase =
    "flex h-10 min-w-10 items-center justify-center rounded-xl border text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Product pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={page === 1}
        onClick={() => pageHandler(page - 1)}
        aria-label="Previous page"
        className={`${buttonBase} border-slate-200 bg-white px-3 text-slate-600 hover:border-blue-300 hover:text-blue-700`}
      >
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {getPages().map((pageNumber) => (
        <button
          type="button"
          key={pageNumber}
          aria-label={`Go to page ${pageNumber}`}
          aria-current={page === pageNumber ? "page" : undefined}
          onClick={() => pageHandler(pageNumber)}
          className={`${buttonBase} px-3 ${
            page === pageNumber
              ? "border-transparent bg-blue-600 text-white shadow-md shadow-blue-500/20"
              : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
          }`}
        >
          {pageNumber}
        </button>
      ))}

      <button
        type="button"
        disabled={page === dynamicPage}
        onClick={() => pageHandler(page + 1)}
        aria-label="Next page"
        className={`${buttonBase} border-slate-200 bg-white px-3 text-slate-600 hover:border-blue-300 hover:text-blue-700`}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={18} />
      </button>
    </nav>
  );
};

export default Pagination;
