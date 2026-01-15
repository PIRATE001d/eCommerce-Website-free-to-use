"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="bg-secondary relative overflow-hidden">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 min-h-[85vh] items-center gap-12 py-16">
        {/* Left Content */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-8 z-10"
        >
          <span className="text-accent-color uppercase tracking-[0.2em] text-sm font-medium">
            New Arrival
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-[1.1] text-text-primary">
            Design Your <br />
            <span className="italic font-light">Dream Home</span>
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed max-w-md">
            Discover our new spring collection focusing on minimalism, superior craftsmanship, and timeless elegance.
          </p>
          <Button size="lg" className="mt-4">
            Shop Now
          </Button>
        </motion.div>

        {/* Right Image */}
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative h-[60vh] md:h-[75vh] w-full"
        >
          <div className="absolute inset-0 bg-accent/20" /> {/* Placeholder bg while loading */}
           {/* Using a placeholder image from Unsplash as per instructions */}
          <div className="relative h-full w-full overflow-hidden">
             <Image
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=2670&auto=format&fit=crop" 
              alt="Minimalist Luxury Interior"
              fill
              className="object-cover object-center"
              priority
             />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
