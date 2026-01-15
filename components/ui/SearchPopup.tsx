"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Search as SearchIcon, ArrowRight } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useEffect, useRef, useState } from "react";

export function SearchPopup() {
  const { isSearchOpen, closeSearch } = useUI();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  // Focus input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSearchOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", query);
    // Implement search logic here
    closeSearch();
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/95 backdrop-blur-md"
        >
          <button
            onClick={closeSearch}
            className="absolute top-8 right-8 p-2 text-text-primary hover:text-text-secondary transition-colors"
          >
            <X className="w-8 h-8 stroke-[1.5]" />
          </button>

          <div className="w-full max-w-4xl px-4">
            <motion.form
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              onSubmit={handleSubmit}
              className="relative"
            >
              <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-text-muted stroke-[1.5]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search specifically for..."
                className="w-full bg-transparent border-b-2 border-gray-200 py-6 pl-16 pr-16 text-3xl md:text-5xl font-serif text-text-primary placeholder:text-gray-200 outline-none focus:border-text-primary transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-text-primary hover:text-accent-color transition-colors"
              >
                <ArrowRight className="w-8 h-8 stroke-[1.5]" />
              </button>
            </motion.form>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-12"
            >
              <h3 className="text-sm font-medium uppercase tracking-widest text-text-muted mb-6">
                Trending Searches
              </h3>
              <div className="flex flex-wrap gap-4">
                {["Minimalist Sofa", "Ceramic Vases", "Lounge Chair", "Table Lamps"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="px-6 py-3 border border-gray-200 rounded-full text-text-secondary hover:border-text-primary hover:text-text-primary transition-all text-sm"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
