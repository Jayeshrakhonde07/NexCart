import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrums = ({ productTitle, title }) => {
  const label = productTitle || title || "Product Details";

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-2 text-sm"
    >
      <Link
        to="/"
        className="flex items-center gap-1 text-slate-500 transition hover:text-blue-600"
      >
        <Home size={16} />
        Home
      </Link>

      <ChevronRight size={15} className="text-slate-400" />

      <Link
        to="/product"
        className="text-slate-500 transition hover:text-blue-600"
      >
        Products
      </Link>

      <ChevronRight size={15} className="text-slate-400" />

      <span className="max-w-[220px] truncate font-medium text-slate-800">
        {label}
      </span>
    </nav>
  );
};

export default Breadcrums;