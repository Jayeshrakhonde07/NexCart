import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductSkeleton from "../components/common/ProductSkeleton";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import MobileFilter from "../components/MobileFilter";

const PRODUCTS_PER_PAGE = 8;

const Products = () => {
  const { data, fetchAllProducts, loading, error } = getData();

  const products = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState(searchParams.get("sort") || "featured");
  const [minRating, setMinRating] = useState(0);
  const [brand, setBrand] = useState("All");
  // max === null means "use the highest price available"
  const [priceRange, setPriceRange] = useState([0, null]);
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Options built from the real product data
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort(),
    ],
    [products],
  );

  const brands = useMemo(() => {
    const source =
      category === "All" ? products : products.filter((p) => p.category === category);
    return [
      "All",
      ...Array.from(new Set(source.map((p) => p.brand).filter(Boolean))).sort(),
    ];
  }, [products, category]);

  const maxPrice = useMemo(() => {
    const highest = products.reduce((m, p) => Math.max(m, Number(p.price) || 0), 0);
    return Math.max(100, Math.ceil(highest / 100) * 100);
  }, [products]);

  const activeRange = [priceRange[0], priceRange[1] ?? maxPrice];

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setBrand("All");
    setPage(1);
  };

  const handleBrand = (value) => {
    setBrand(value);
    setPage(1);
  };

  const handlePrice = (range) => {
    setPriceRange(range);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, null]);
    setPage(1);
  };

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredData = useMemo(() => {
    const [min, max] = [priceRange[0], priceRange[1] ?? maxPrice];
    const query = search.toLowerCase().trim();

    return products.filter((item) => {
      const price = Number(item.price) || 0;

      return (
        (item.title || "").toLowerCase().includes(query) &&
        (category === "All" || item.category === category) &&
        (brand === "All" || item.brand === brand) &&
        price >= min &&
        price <= max &&
        (Number(item.rating) || 0) >= minRating
      );
    });
  }, [products, search, category, brand, priceRange, maxPrice, minRating]);

  const sortedData = useMemo(() => {
    const list = [...filteredData];
    const by = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => (b.rating || 0) - (a.rating || 0),
      discount: (a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0),
    }[sort];
    return by ? list.sort(by) : list;
  }, [filteredData, sort]);

  const dynamicPage = Math.ceil(sortedData.length / PRODUCTS_PER_PAGE);

  useEffect(() => {
    if (dynamicPage === 0 && page !== 1) setPage(1);
    else if (dynamicPage > 0 && page > dynamicPage) setPage(dynamicPage);
  }, [dynamicPage, page]);

  const paginatedData = sortedData.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE,
  );

  const filterProps = {
    search,
    setSearch: handleSearch,
    category,
    setCategory: handleCategory,
    brand,
    setBrand: handleBrand,
    priceRange: activeRange,
    setPriceRange: handlePrice,
    categories,
    brands,
    maxPrice,
    onReset: clearFilters,
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 text-center sm:mb-10">
          <span className="mb-3 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Our Collection
          </span>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Explore Our{" "}
            <span className="text-blue-600">
              Products
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Discover quality products at great prices. Find exactly what you
            need with our easy-to-use filters.
          </p>
        </div>

        <MobileFilter
          {...filterProps}
          openFilter={openFilter}
          setOpenFilter={setOpenFilter}
        />

        {loading || (!error && products.length === 0) ? (
          <div
            className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
            aria-busy="true"
            aria-label="Loading products"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-5 py-10 text-center">
            <h2 className="text-xl font-bold text-slate-900">
              Couldn't load products
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-500">{error}</p>
            <button
              type="button"
              onClick={fetchAllProducts}
              className="site-button mt-5 rounded-xl px-5 py-3 text-sm font-bold"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="flex items-start gap-8">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 font-heading text-lg font-bold text-slate-900">
                  Filters
                </h2>
                <FilterSection {...filterProps} />
              </div>
            </aside>

            <section className="min-w-0 flex-1">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                    All Products
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {filteredData.length}{" "}
                    {filteredData.length === 1 ? "product" : "products"} found
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor="min-rating">Minimum rating</label>
                  <select
                    id="min-rating"
                    value={minRating}
                    onChange={(e) => { setMinRating(Number(e.target.value)); setPage(1); }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value={0}>Any rating</option>
                    <option value={3}>3★ &amp; up</option>
                    <option value={4}>4★ &amp; up</option>
                    <option value={4.5}>4.5★ &amp; up</option>
                  </select>
                  <label className="sr-only" htmlFor="sort-by">Sort by</label>
                  <select
                    id="sort-by"
                    value={sort}
                    onChange={(e) => { setSort(e.target.value); setPage(1); }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="rating">Top rated</option>
                    <option value="discount">Biggest discount</option>
                  </select>
                </div>
              </div>

              {filteredData.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
                    {paginatedData.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {dynamicPage > 1 && (
                    <div className="mt-10 flex justify-center">
                      <Pagination
                        pageHandler={pageHandler}
                        page={page}
                        dynamicPage={dynamicPage}
                      />
                    </div>
                  )}
                </>
              ) : (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center sm:min-h-[450px]">
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    No products found
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    We couldn't find any products matching your filters. Try
                    changing your search, category, brand, or price range.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="site-button mt-5 rounded-xl px-5 py-3 text-sm font-bold"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
};

export default Products;