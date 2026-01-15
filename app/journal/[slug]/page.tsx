"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Facebook, Twitter, Link as LinkIcon } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function JournalArticlePage({ params }: PageProps) {
  const resolvedParams = use(params);

  return (
    <article className="bg-primary min-h-screen pb-24">
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full bg-accent mb-12">
        <Image
           src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2670&auto=format&fit=crop"
           alt="Article Hero"
           fill
           className="object-cover"
           priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container-custom max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
           <div className="flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-widest text-text-muted mb-6">
              <span>Design Trends</span>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span>April 12, 2026</span>
           </div>
           <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-primary mb-8 leading-tight">
            The Evolution of Minimalism in 2026
           </h1>
           <p className="text-xl text-text-secondary font-light leading-relaxed">
             How the minimalist movement is shifting towards warmth, texture, and sustainable luxury, redefining what it means to live with less.
           </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-headings:font-serif prose-headings:font-normal prose-headings:text-text-primary prose-p:text-text-secondary prose-a:text-text-primary prose-a:underline hover:prose-a:text-accent-color transition-colors max-w-none mb-16">
          <p>
            Minimalism has long been associated with stark white walls, empty spaces, and a cooler color palette. However, as we move through 2026, we are witnessing a profound shift. The new minimalism—often coined "Warm Minimalism"—prioritizes comfort and sensory experience alongside the traditional tenets of simplicity and functionality.
          </p>
          
          <h3>Texture is the New Color</h3>
          <p>
             In the absence of clutter, texture takes center stage. We are seeing a resurgence of bouclé, raw linen, unpolished stone, and rich woods. These elements add depth and visual interest without creating visual noise. The goal is to create environments that feel grounded and tactile.
          </p>

          <figure>
            <div className="relative aspect-[16/9] w-full my-8 bg-accent not-prose">
               <Image
                 src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop"
                 alt="Textural Detail"
                 fill
                 className="object-cover"
               />
            </div>
            <figcaption className="text-center text-sm text-text-muted italic">
              Natural textures bring warmth to minimalist spaces.
            </figcaption>
          </figure>

          <h3>Sustainable Luxury</h3>
          <p>
            The ethos of "buy less, buy better" is stronger than ever. Consumers are investing in heirloom-quality pieces made from sustainable materials. It is no longer just about the aesthetic of the object, but its origin, its manufacturing process, and its longevity. Minimalism is becoming synonymous with conscious consumption.
          </p>
        </div>

        {/* Footer / Share */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/journal" className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-accent-color transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Journal
          </Link>

          <div className="flex items-center gap-4">
             <span className="text-sm font-medium text-text-primary">Share:</span>
             <button className="p-2 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all"><Facebook className="w-4 h-4" /></button>
             <button className="p-2 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all"><Twitter className="w-4 h-4" /></button>
             <button className="p-2 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all"><LinkIcon className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </article>
  );
}
