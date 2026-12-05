import { useMemo } from "react";
import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import ProductRail from "../components/home/ProductRail";
import Newsletter from "../components/home/Newsletter";
import Statement from "../components/home/Statement";
import Features from "../components/Features";
import MidBanner from "../components/MidBanner";
import { getData } from "../context/DataContext";
import { useShop } from "../context/ShopContext";

const Home = () => {
  const { data, loading } = getData();
  const { recent } = useShop();

  const { trending, bestSellers, newArrivals } = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    return {
      trending: [...list].sort((a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0)),
      bestSellers: [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)),
      newArrivals: [...list].sort((a, b) => b.id - a.id),
    };
  }, [data]);

  return (
    <div className="overflow-x-clip bg-slate-50">
      <Hero />
      <Features />
      <Categories products={Array.isArray(data) ? data : []} />
      <ProductRail title="Trending now" subtitle="Biggest current discounts" products={trending} loading={loading} />
      <MidBanner />
      <Statement />
      <ProductRail title="Best sellers" subtitle="Highest rated in the catalogue" products={bestSellers} loading={loading} />
      <ProductRail title="New arrivals" products={newArrivals} loading={loading} />
      <ProductRail title="Recently viewed" products={recent} loading={false} to="/product" />
      <Newsletter />
    </div>
  );
};

export default Home;
