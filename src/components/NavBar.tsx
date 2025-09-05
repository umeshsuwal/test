"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.png" alt="SajhaMela Logo" width={60} height={60} />
            <span className="text-xl font-bold text-blue-500"
              style={{ fontFamily: 'Rosmatika, sans-serif' }}>
              SajhaMela
            </span>
          </Link>

          {/* Right Navigation */}
          <div className="flex items-center space-x-4">
            <Link href="/auth/sign-in">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Log in
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white">Sign up</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}