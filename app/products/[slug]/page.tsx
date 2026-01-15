"use client";

import { use, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const [quantity, setQuantity] = useState(1);

  // Dummy product data based on slug
  const product = {
    id: resolvedParams.slug,
    name: "Lusso Lounge Chair",
    price: 1299,
    rating: 4.8,
    reviews: 124,
    description: "The Lusso Lounge Chair is a masterclass in comfort and style. Upholstered in premium Italian velvet and supported by a solid oak frame, it offers a sophisticated silhouette that complements any modern interior.",
    features: [
      "Solid Oak Frame",
      "Premium Velvet Upholstery",
      "High-density Foam Cushioning",
      "Handcrafted in Italy"
    ],
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=2787&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1500&auto=format&fit=crop"
    ]
  };

  return (
    <div className="bg-primary min-h-screen py-12 md:py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square bg-accent overflow-hidden"
            >
               <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.5, delay: 0.1 }}
                   className="relative aspect-square bg-accent overflow-hidden"
                 >
                   <Image
                      src={product.images[1]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                </motion.div>
            </div>
          </div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-2 flex items-center gap-2">
              <div className="flex text-accent-color">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs text-text-muted font-medium">({product.reviews} Reviews)</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
              {product.name}
            </h1>
            <p className="text-2xl text-text-primary font-medium mb-8">
              ${product.price}
            </p>

            <div className="prose prose-sm text-text-secondary mb-8 leading-relaxed">
              <p>{product.description}</p>
              <ul className="list-disc pl-5 mt-4 space-y-1">
                {product.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>

            <div className="border-t border-b border-gray-100 py-6 mb-8">
              <div className="flex items-center gap-8 mb-6">
                <span className="text-sm font-medium uppercase tracking-widest text-text-primary">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-sm">
                   <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-50 transition-colors"
                   >
                     <Minus className="w-4 h-4" />
                   </button>
                   <span className="w-12 text-center font-medium">{quantity}</span>
                   <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-50 transition-colors"
                   >
                     <Plus className="w-4 h-4" />
                   </button>
                </div>
              </div>

               <div className="flex gap-4">
                 <Button className="flex-1 py-6 text-lg">Add to Cart</Button>
                 <Button variant="outline" className="flex-1 py-6 text-lg">Buy Now</Button>
               </div>
            </div>
            
            <p className="text-xs text-text-muted text-center">
              Free shipping on orders over $2500. 10-year warranty included.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
