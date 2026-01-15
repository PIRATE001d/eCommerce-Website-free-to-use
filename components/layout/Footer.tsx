"use client";

import Link from "next/link";
import { ArrowRight, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 pr-0 md:pr-12">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight block mb-6">
              LUXE INTERIORS
            </Link>
            <p className="text-text-secondary mb-8 max-w-sm">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex items-center border-b border-gray-300 pb-2 max-w-md focus-within:border-black transition-colors">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border-none outline-none flex-1 placeholder:text-gray-400 text-text-primary"
              />
              <button 
                type="submit"
                className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:opacity-70 transition-opacity"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-serif text-lg mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link href="#" className="hover:text-text-primary transition-colors">All Products</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">New Arrivals</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Living Room</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Bedroom</Link></li>
            </ul>
          </div>

           {/* Links 2 */}
           <div>
            <h4 className="font-serif text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link href="#" className="hover:text-text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Journal</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 text-xs text-text-muted">
          <p>© 2026 Luxe Interiors. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-text-primary transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
