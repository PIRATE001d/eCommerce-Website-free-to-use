"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const collections = [
  {
    id: "living-room",
    name: "Living Room",
    description: "Curated pieces for the heart of your home.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000&auto=format&fit=crop",
    count: 24
  },
  {
    id: "bedroom",
    name: "Bedroom",
    description: "Serene designs for restful slumbers.",
    image: "https://images.unsplash.com/photo-1616594039964-40891a91395b?q=80&w=2670&auto=format&fit=crop",
    count: 18
  },
  {
    id: "dining",
    name: "Dining",
    description: "Elegant settings for memorable gatherings.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=2532&auto=format&fit=crop",
    count: 12
  },
  {
    id: "lighting",
    name: "Lighting",
    description: "Illuminate your space with sculptural forms.",
    image: "https://images.unsplash.com/photo-1513506003013-68d27d9410a6?q=80&w=2670&auto=format&fit=crop",
    count: 35
  },
    {
    id: "decor",
    name: "Decor",
    description: "Finishing touches that define your style.",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1500&auto=format&fit=crop",
    count: 42
  },
    {
    id: "textiles",
    name: "Textiles",
    description: "Soft textures to add warmth and comfort.",
    image: "https://images.unsplash.com/photo-1522771753035-4a50468057f7?q=80&w=2670&auto=format&fit=crop",
    count: 15
  },
];

export default function CollectionsPage() {
  return (
    <div className="bg-primary min-h-screen py-24">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl text-text-primary mb-6"
          >
            Our Collections
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-secondary text-lg leading-relaxed"
          >
            Explore our thoughtfully curated series of furniture and decor, designed to bring harmony and sophisticated luxury to every corner of your home.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link 
                href={`/collections/${collection.id}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-accent mb-6">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-serif text-2xl text-text-primary mb-2 group-hover:text-text-secondary transition-colors">
                      {collection.name}
                    </h2>
                    <p className="text-text-secondary text-sm mb-3">
                      {collection.description}
                    </p>
                    <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
                      {collection.count} Products
                    </span>
                  </div>
                  <div className="p-2 border border-gray-200 rounded-full text-text-primary group-hover:bg-text-primary group-hover:text-white transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
