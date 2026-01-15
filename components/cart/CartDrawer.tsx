"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useUI } from "@/context/UIContext";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

// Dummy Cart Data
const cartItems = [
  {
    id: 1,
    name: "Lusso Lounge Chair",
    price: 1299,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=2787&auto=format&fit=crop",
    variant: "Charcoal Grey",
  },
  {
    id: 3,
    name: "Ceramic Vase Set",
    price: 149,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1500&auto=format&fit=crop",
    variant: "Matte White",
  },
];

export function CartDrawer() {
  const { isCartOpen, closeCart } = useUI();
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[101] w-full max-w-md bg-primary shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-medium">Shopping Bag ({cartItems.length})</h2>
              <button onClick={closeCart} className="p-2 hover:bg-secondary rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-20 h-24 bg-accent flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <Link href={`/products/${item.id}`} className="font-medium hover:text-text-secondary transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <span className="text-sm font-medium">${item.price}</span>
                      </div>
                      <p className="text-xs text-text-muted">{item.variant}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-secondary rounded-sm">
                        <button className="p-1.5 hover:text-accent-color transition-colors"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs w-6 text-center font-medium">{item.quantity}</span>
                        <button className="p-1.5 hover:text-accent-color transition-colors"><Plus className="w-3 h-3" /></button>
                      </div>
                      <button className="text-xs underline text-text-muted hover:text-red-500 transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 p-6 space-y-4 bg-secondary/30">
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium text-lg">${subtotal}</span>
              </div>
              <p className="text-xs text-text-muted text-center">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="grid gap-3">
                <Button className="w-full" onClick={closeCart}>Checkout</Button>
                <Button variant="outline" className="w-full" onClick={() => { closeCart(); /* navigate to /cart */ }}>
                   <Link href="/cart" className="w-full h-full flex items-center justify-center">View Cart</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
