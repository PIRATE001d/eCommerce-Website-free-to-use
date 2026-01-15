"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Sharing dummy data for now
const cartItems = [
  {
    id: 1,
    name: "Lusso Lounge Chair",
    price: 1299,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=2787&auto=format&fit=crop",
    variant: "Charcoal Grey",
    sku: "LUS-CHR-001"
  },
  {
    id: 3,
    name: "Ceramic Vase Set",
    price: 149,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1500&auto=format&fit=crop",
    variant: "Matte White",
    sku: "CER-VAS-003"
  },
];

export default function CartPage() {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="bg-secondary min-h-screen py-16 lg:py-24">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Main Cart Area */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h1 className="font-serif text-3xl md:text-4xl text-text-primary">Your Cart</h1>
              <span className="text-text-secondary">{cartItems.length} items</span>
            </div>

            <div className="bg-primary rounded-sm shadow-sm border border-gray-100 overflow-hidden">
              {/* Table Header (Desktop) */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 text-sm font-medium text-text-secondary uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Items */}
              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Product Info */}
                    <div className="col-span-1 md:col-span-6 flex gap-6">
                       <div className="relative w-24 h-32 bg-accent flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between py-1">
                        <div>
                          <Link href={`/products/${item.id}`} className="font-serif text-lg text-text-primary hover:text-accent-color transition-colors">
                            {item.name}
                          </Link>
                          <p className="text-sm text-text-muted mt-1">Variant: {item.variant}</p>
                          <p className="text-xs text-text-muted mt-1">SKU: {item.sku}</p>
                        </div>
                        <button className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition-colors w-fit md:hidden">
                            <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-1 md:col-span-2 flex justify-center md:justify-center">
                       <div className="flex items-center border border-gray-200 rounded-sm">
                        <button className="p-2 hover:bg-gray-50 transition-colors"><Minus className="w-3 h-3" /></button>
                        <span className="text-sm w-8 text-center">{item.quantity}</span>
                        <button className="p-2 hover:bg-gray-50 transition-colors"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden md:block col-span-2 text-right text-text-secondary">
                        ${item.price}
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center md:block col-span-1 md:col-span-2 text-right">
                        <span className="md:hidden font-medium text-text-secondary">Total:</span>
                        <span className="font-medium text-text-primary">${item.price * item.quantity}</span>
                         <button className="hidden md:inline-flex ml-4 text-text-muted hover:text-red-500 transition-colors" title="Remove Item">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/collections" className="inline-flex items-center gap-2 mt-8 text-sm font-medium uppercase tracking-widest hover:text-accent-color transition-colors">
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
          </div>

          {/* Checkout Summary */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-primary p-8 rounded-sm shadow-sm border border-gray-100 sticky top-28">
              <h2 className="font-serif text-xl mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm mb-8">
                <div className="flex justify-between text-text-secondary">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                </div>
                 <div className="flex justify-between text-text-secondary">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                </div>
                 <div className="flex justify-between text-text-secondary">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between font-medium text-lg text-text-primary">
                    <span>Total</span>
                    <span>${subtotal}</span>
                </div>
              </div>

              <Button className="w-full mb-4">Proceed to Checkout</Button>
              <p className="text-center text-xs text-text-muted">
                Secure Checkout powered by Stripe
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
