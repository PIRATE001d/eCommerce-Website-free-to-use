"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function BrandStory() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-text-secondary mb-4 block">
            Our Story
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-text-primary mb-6 leading-tight">
            Crafting spaces that <br />
            <span className="italic font-light">tell your story.</span>
          </h2>
          <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
             <p>
              We believe that good design is more than just aesthetics—it's about creating a sanctuary. Every piece in our collection is handly selected for its timeless appeal and superior craftsmanship.
            </p>
            <p>
              From sustainable materials to artisanal manufacturing, we ensure that every item not only looks beautiful but stands the test of time.
            </p>
          </div>
          <Button variant="secondary" className="mt-8">
            Read Our Journal
          </Button>
        </motion.div>

        {/* Right: Image */}
        <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             viewport={{ once: true }}
             className="order-1 md:order-2 relative h-[500px] md:h-[600px] w-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop"
            alt="Artisanal Craftsmanship"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
