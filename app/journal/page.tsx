"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Dummy blog posts
const posts = [
  {
    slug: "minimalism-in-2026",
    title: "The Evolution of Minimalism in 2026",
    excerpt: "How the minimalist movement is shifting towards warmth, texture, and sustainable luxury.",
    category: "Design Trends",
    date: "April 12, 2026",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    slug: "artisanal-craftsmanship",
    title: "Celebrating Artisanal Craftsmanship",
    excerpt: "Meet the makers behind our newest ceramic collection and discover the stories woven into every piece.",
    category: "Behind the Scenes",
    date: "March 28, 2026",
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1500&auto=format&fit=crop"
  },
  {
    slug: "sustainable-materials",
    title: "A Guide to Sustainable Interior Materials",
    excerpt: "From reclaimed wood to organic linen, explore the materials that are reshaping eco-conscious living.",
    category: "Sustainability",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1522771753035-4a50468057f7?q=80&w=2670&auto=format&fit=crop"
  },
  {
    slug: "lighting-guide",
    title: "The Art of Layering Light",
    excerpt: "Transform your space with our comprehensive guide to ambient, task, and accent lighting.",
    category: "How-To",
    date: "March 02, 2026",
    image: "https://images.unsplash.com/photo-1513506003013-68d27d9410a6?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function JournalPage() {
  return (
    <div className="bg-primary min-h-screen py-24">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
           <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium uppercase tracking-widest text-text-muted mb-4 block"
          >
            The Journal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-text-primary mb-6"
          >
            Stories & Inspiration
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-secondary text-lg leading-relaxed"
          >
            Insights on design, sustainability, and the art of living well.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <Link 
                href={`/journal/${post.slug}`}
                className={`group flex flex-col ${index === 0 ? "md:grid md:grid-cols-2 md:items-center md:gap-12" : ""}`}
              >
                <div className={`relative overflow-hidden bg-accent mb-6 ${index === 0 ? "h-[500px] mb-0" : "aspect-[16/10]"}`}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                <div className="flex flex-col items-start">
                   <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-text-muted mb-4">
                      <span>{post.category}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{post.date}</span>
                   </div>
                  <h2 className={`font-serif text-text-primary mb-4 group-hover:text-text-secondary transition-colors ${index === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                    {post.title}
                  </h2>
                  <p className="text-text-secondary mb-6 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest border-b border-black pb-1 group-hover:text-text-secondary group-hover:border-text-secondary transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
