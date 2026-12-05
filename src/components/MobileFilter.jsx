import React from "react";
import { SlidersHorizontal, X, Search, RotateCcw } from "lucide-react";
import { formatLabel } from "../utils/format";

const MobileFilter = ({
  openFilter,
  setOpenFilter,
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
    <div className="mb-6 lg:hidden">
      <div className="flex gap-3">
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpenFilter(!openFilter)}
          aria-expanded={openFilter}
          className="site-button shrink-0 rounded-xl px-4 py-3 text-sm font-bold"
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>
      </div>

      {openFilter && (
        <>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpenFilter(false)}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px]"
          />

          <div className="fixed inset-y-0 right-0 z-50 flex w-[min(90%,380px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <SlidersHorizontal size={20} />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-slate-900">
                    Filters
                  </h2>
                  <p className="text-xs text-slate-500">Refine your search</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpenFilter(false)}
                aria-label="Close filters"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {/* Category */}
              <section>
                <h3 className="mb-3 text-sm font-bold text-slate-800">
                  Category
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setCategory(item)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        category === item
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      {item === "All" ? "All" : formatLabel(item)}
                    </button>
                  ))}
                </div>
              </section>

              {/* Brand */}
              <section>
                <label
                  htmlFor="mobile-brand"
                  className="mb-3 block text-sm font-bold text-slate-800"
                >
                  Brand
                </label>
                <select
                  id="mobile-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item === "All" ? "All Brands" : item}
                    </option>
                  ))}
                </select>
              </section>

              {/* Price */}
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">
                    Maximum Price
                  </h3>
                  <span className="text-sm font-bold text-blue-700">
                    ${maxValue}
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
                  className="w-full accent-blue-600"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>$0</span>
                  <span>${maxPrice}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="mobile-min-price"
                      className="mb-1 block text-xs text-slate-500"
                    >
                      Minimum
                    </label>
                    <input
                      id="mobile-min-price"
                      type="number"
                      min="0"
                      max={maxValue}
                      value={minValue}
                      onChange={(e) =>
                        setPriceRange([
                          Math.max(
                            0,
                            Math.min(Number(e.target.value) || 0, maxValue),
                          ),
                          maxValue,
                        ])
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mobile-max-price"
                      className="mb-1 block text-xs text-slate-500"
                    >
                      Maximum
                    </label>
                    <input
                      id="mobile-max-price"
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
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </section>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 p-5">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setOpenFilter(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                type="button"
                onClick={() => setOpenFilter(false)}
                className="site-button rounded-xl px-3 py-3 text-sm font-bold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MobileFilter;
