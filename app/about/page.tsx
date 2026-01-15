"use client";

import Image from "next/image";
import { Award, PenTool, Sprout } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="bg-primary min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2600&auto=format&fit=crop"
          alt="Luxe Interiors Philosophy"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
        >
          <span className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] mb-4 block opacity-80">
            Our Philosophy
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light mb-6">
            Designing for the soul.
          </h1>
          <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed max-w-2xl mx-auto">
            We believe that your home should be a reflection of your inner self—a sanctuary of peace, beauty, and timeless elegance.
          </p>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            {...fadeInUp}
            className="relative aspect-[3/4] bg-accent order-2 md:order-1"
          >
             <Image
              src="https://images.unsplash.com/photo-1507133750069-bef72f3704a9?q=80&w=1500&auto=format&fit=crop"
              alt="Craftsmanship"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="font-serif text-3xl md:text-5xl text-text-primary mb-8">
              Curated for the<br /><span className="italic text-text-secondary">Discerning Eye</span>
            </h2>
            <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
              <p>
                Founded in 2024, Luxe Interiors was born from a desire to bridge the gap between artisanal craftsmanship and modern minimalist design. We traverse the globe to find makers who still honor time-worn traditions, bringing their creations to a contemporary audience.
              </p>
              <p>
                Every piece in our collection tells a story—of the hands that shaped it, the materials that formed it, and the culture that inspired it. We favor slow design over fast fashion, ensuring that what you buy today will be cherished for generations.
              </p>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-100 flex gap-12">
               <div>
                  <span className="block text-3xl font-serif text-text-primary mb-1">15+</span>
                  <span className="text-xs uppercase tracking-widest text-text-muted">Countries Sourced</span>
               </div>
               <div>
                  <span className="block text-3xl font-serif text-text-primary mb-1">200+</span>
                  <span className="text-xs uppercase tracking-widest text-text-muted">Artisans</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container-custom">
          <motion.div 
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-20"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-6">
              Core Values
            </h2>
            <p className="text-text-secondary">
              The principles that guide every decision we make.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[ 
              {
                icon: Award,
                title: "Uncompromising Quality",
                text: "We meticulously inspect every detail, ensuring that our furniture not only looks beautiful but stands the test of time."
              },
              {
                icon: Sprout,
                title: "Sustainable Practices",
                text: "We prioritize eco-friendly materials and ethical manufacturing processes, minimizing our footprint on the planet."
              },
               {
                icon: PenTool,
                title: "Timeless Design",
                text: "We steer clear of fleeting trends, focusing instead on forms and aesthetics that endure beyond the season."
              }
            ].map((value, i) => (
              <motion.div key={i} variants={staggerItem} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white border border-gray-100 flex items-center justify-center mb-6 text-text-primary shadow-sm">
                  <value.icon className="w-8 h-8 stroke-[1]" />
                </div>
                <h3 className="font-serif text-xl text-text-primary mb-4">{value.title}</h3>
                <p className="text-text-secondary leading-relaxed text-sm">{value.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team / Founder */}
       <section className="py-24">
        <div className="container-custom">
           <motion.div 
             {...fadeInUp}
             className="flex flex-col md:flex-row gap-12 items-center bg-white p-8 md:p-12 border border-gray-100 shadow-sm"
           >
               <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden bg-accent flex-shrink-0 border-4 border-white shadow-md">
                   <Image
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop"
                      alt="Founder"
                      fill
                      className="object-cover"
                   />
               </div>
               <div>
                  <blockquote className="font-serif text-2xl md:text-3xl text-text-primary leading-tight mb-6 italic">
                    "True luxury is not about abundance, but about the absence of vulgarity and the presence of meaning."
                  </blockquote>
                  <div>
                    <span className="block font-medium text-text-primary">Elena Vorelli</span>
                    <span className="text-sm text-text-muted">Founder & Lead Curator</span>
                  </div>
               </div>
           </motion.div>
        </div>
       </section>
    </div>
  );
}
