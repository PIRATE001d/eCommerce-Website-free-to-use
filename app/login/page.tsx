"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-primary py-24">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md px-8 py-12 bg-white border border-gray-100 shadow-sm"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl text-text-primary mb-2">Welcome Back</h1>
          <p className="text-text-secondary text-sm">Please enter your details to sign in.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-widest text-text-primary">
              Email Address
            </label>
            <input
              type="email"
              className="w-full h-12 px-4 bg-secondary border border-transparent focus:border-black outline-none transition-colors rounded-sm"
              placeholder="name@example.com"
            />
          </div>

           <div className="space-y-2">
            <div className="flex justify-between items-center">
                <label className="text-xs font-medium uppercase tracking-widest text-text-primary">
                  Password
                </label>
                <Link href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">
                  Forgot Password?
                </Link>
            </div>
            <input
              type="password"
              className="w-full h-12 px-4 bg-secondary border border-transparent focus:border-black outline-none transition-colors rounded-sm"
              placeholder="••••••••"
            />
          </div>

          <Button className="w-full mt-4">Sign In</Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-text-secondary">
            Don't have an account?{" "}
            <Link href="/register" className="font-medium text-text-primary hover:underline underline-offset-4">
              Create Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
