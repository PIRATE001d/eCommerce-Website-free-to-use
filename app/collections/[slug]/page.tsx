"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";

// Dummy product generator
const generateProducts = (category: string) => {
  return Array.from({ length: 8 }).map((_, i) => ({
    id: `${category}-${i + 1}`,
    name: `${category.charAt(0).toUpperCase() + category.slice(1)} Item ${i + 1}`,
    price: Math.floor(Math.random() * 1000) + 100,
    image: `https://source.unsplash.com/random?${category},luxury&sig=${i}`, // Will use placeholders for now or handled by next.config
    category: category,
  }));
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CollectionPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
     setProducts(generateProducts(resolvedParams.slug));
  }, [resolvedParams.slug]);

  if (!products) return notFound();

  return (
    <div className="bg-primary min-h-screen">
      {/* Header */}
      <div className="bg-secondary py-20">
        <div className="container-custom">
           <span className="text-xs font-medium uppercase tracking-widest text-text-muted mb-4 block">
            Collection
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-text-primary capitalize mb-6">
            {resolvedParams.slug.replace("-", " ")}
          </h1>
          <p className="text-text-secondary max-w-xl text-lg">
            Discover our exclusive range of {resolvedParams.slug.replace("-", " ")} furniture, merging comfort with contemporary design.
          </p>
        </div>
      </div>

      {/* Filters & Grid */}
      <div className="container-custom py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-100">
           <span className="text-sm text-text-secondary">{products.length} Products</span>
           
           <div className="flex gap-4">
              <button className="flex items-center gap-2 text-sm font-medium hover:text-text-secondary transition-colors">
                Filter <SlidersHorizontal className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 text-sm font-medium hover:text-text-secondary transition-colors">
                Sort by <ChevronDown className="w-4 h-4" />
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
           {products.map((product, index) => (
             <Link key={product.id} href={`/products/${product.id}`} className="group">
                <div className="relative aspect-[3/4] bg-accent overflow-hidden mb-4">
                  <Image
                    src={`https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1500&auto=format&fit=crop`} // Fallback static image for demo stability
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {index === 0 && (
                     <span className="absolute top-4 left-4 bg-primary text-text-primary text-[10px] uppercase tracking-widest font-bold px-3 py-1">
                        Best Seller
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-lg text-text-primary group-hover:text-text-secondary transition-colors">
                  {product.name}
                </h3>
                <span className="text-text-secondary text-sm">
                  ${product.price}
                </span>
             </Link>
           ))}
        </div>
      </div>
    </div>
  );
}
