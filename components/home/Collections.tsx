"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Living Room",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000&auto=format&fit=crop",
    href: "/collections/living-room",
  },
  {
    name: "Bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-40891a91395b?q=80&w=2670&auto=format&fit=crop",
    href: "/collections/bedroom",
  },
  {
    name: "Dining",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=2532&auto=format&fit=crop",
    href: "/collections/dining",
  },
];

export function Collections() {
  return (
    <section className="py-24 bg-primary">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary">
            Shop by Category
          </h2>
          <Link href="/collections" className="text-sm uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors border-b border-transparent hover:border-text-primary pb-1">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={cat.href} className="block relative h-[500px] w-full overflow-hidden bg-accent mb-6">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
              </Link>
              <div className="flex flex-col items-center text-center">
                <h3 className="font-serif text-2xl text-text-primary mb-2">
                  {cat.name}
                </h3>
                <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary inline-flex items-center gap-2 transition-colors">
                  Explore Collection <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
