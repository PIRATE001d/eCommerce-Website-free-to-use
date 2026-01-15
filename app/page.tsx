import { Hero } from "@/components/home/Hero";
import { Collections } from "@/components/home/Collections";
import { ProductGrid } from "@/components/home/ProductGrid";
import { BrandStory } from "@/components/home/BrandStory";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <ProductGrid />
      <BrandStory />
    </>
  );
}
