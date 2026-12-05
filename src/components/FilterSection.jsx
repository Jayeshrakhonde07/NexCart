import React from "react";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { formatLabel } from "../utils/format";

const FilterSection = ({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  categories,
  brands,
  maxPrice,
  onReset,
}) => {
  
  const [minValue, maxValue] = priceRange;

  return (
    <div className="w-full space-y-6">
      {/* Search */}
      <div>
        <label
          htmlFor="filter-search"
          className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800"
        >
          <Search size={17} className="text-blue-600" />
          Search Products
        </label>

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="filter-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="mb-3 text-sm font-bold text-slate-800">Category</p>

        <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
          {categories.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <input
                type="radio"
                name="product-category"
                checked={category === item}
                onChange={() => setCategory(item)}
                className="h-4 w-4 accent-blue-600"
              />
              <span
                className={
                  category === item ? "font-semibold text-blue-700" : ""
                }
              >
                {item === "All" ? "All" : formatLabel(item)}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label
          htmlFor="filter-brand"
          className="mb-3 block text-sm font-bold text-slate-800"
        >
          Brand
        </label>

        <select
          id="filter-brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        >
          {brands.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Brands" : item}
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <SlidersHorizontal size={16} className="text-blue-600" />
            Price Range
          </span>
          <span className="text-xs font-semibold text-blue-700">
            ${minValue} – ${maxValue}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max={maxPrice}
          step="10"
          value={maxValue}
          onChange={(e) =>
            setPriceRange([
              minValue,
              Math.max(minValue, Number(e.target.value)),
            ])
          }
          className="w-full cursor-pointer accent-blue-600"
        />

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>$0</span>
          <span>${maxPrice}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="filter-min"
              className="mb-1 block text-xs text-slate-500"
            >
              Minimum
            </label>
            <input
              id="filter-min"
              type="number"
              min="0"
              max={maxValue}
              value={minValue}
              onChange={(e) =>
                setPriceRange([
                  Math.max(0, Math.min(Number(e.target.value) || 0, maxValue)),
                  maxValue,
                ])
              }
              className="w-full rounded-lg border border-slate-200 px-2 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="filter-max"
              className="mb-1 block text-xs text-slate-500"
            >
              Maximum
            </label>
            <input
              id="filter-max"
              type="number"
              min={minValue}
              max={maxPrice}
              value={maxValue}
              onChange={(e) =>
                setPriceRange([
                  minValue,
                  Math.min(
                    maxPrice,
                    Math.max(Number(e.target.value) || 0, minValue),
                  ),
                ])
              }
              className="w-full rounded-lg border border-slate-200 px-2 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
      >
        <RotateCcw size={16} />
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSection;
