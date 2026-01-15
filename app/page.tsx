import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Collections } from "@/components/home/Collections";
import { ProductGrid } from "@/components/home/ProductGrid";
import { BrandStory } from "@/components/home/BrandStory";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Collections />
        <ProductGrid />
        <BrandStory />
      </main>
      <Footer />
    </div>
  );
}
