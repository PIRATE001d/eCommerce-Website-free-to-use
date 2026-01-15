"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Lusso Lounge Chair",
    price: "$1,299",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=2787&auto=format&fit=crop",
    isNew: true,
  },
  {
    id: 2,
    name: "Travertine Side Table",
    price: "$899",
    image: "https://images.unsplash.com/photo-1631603090989-93f9ef6f9d63?q=80&w=1500&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Ceramic Vase Set",
    price: "$149",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1500&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Velvet Accent Chair",
    price: "$1,599",
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1500&auto=format&fit=crop",
    isNew: true,
  },
];

export function ProductGrid() {
  return (
    <section className="py-24 bg-primary">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-4">
            Featured Arrivals
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Curated pieces defining modern luxury and understated elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-accent overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* New Badge */}
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-primary/90 text-text-primary text-[10px] uppercase tracking-widest font-bold px-3 py-1">
                    New
                  </span>
                )}

                {/* Add to Cart Button (Slide Up) */}
                <button className="absolute bottom-4 left-4 right-4 bg-white text-text-primary py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm hover:bg-black hover:text-white">
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-lg text-text-primary group-hover:text-text-secondary transition-colors">
                  {product.name}
                </h3>
                <span className="text-text-secondary font-sans">
                  {product.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
