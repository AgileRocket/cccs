"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";

const navigation = [
  { name: "Home", href: "/", dropdown: false },
  { name: "Schools", href: "/schools", dropdown: true },
  { name: "Admissions", href: "/admissions", dropdown: true },
  { name: "Resources", href: "/resources", dropdown: true },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex h-20 items-center justify-between bg-white/90 backdrop-blur-md rounded-2xl shadow-lg px-6 border border-border/20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/cccs-logo.svg"
              alt="CCCS Warriors Shield"
              width={50}
              height={50}
              priority
            />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-heading font-bold text-cccs-gray-dark uppercase tracking-tight leading-none">
                Calvary Christian School
              </span>
              <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">
                Love God • Love People • Love Out Loud
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-cccs-purple-accent relative group"
              >
                {item.name}
                {item.dropdown && (
                  <span className="ml-1 text-xs">▼</span>
                )}
              </Link>
            ))}

            {/* Give Button */}
            <a
              href="https://calvary-chapel-christian-school.myhelcim.com/hosted/?token=ac910d51f864624344578c"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2 text-sm font-medium text-cccs-purple-primary border-2 border-cccs-purple-primary rounded-md hover:bg-cccs-purple-primary hover:text-white transition-colors"
            >
              <Heart className="h-4 w-4" />
              Give
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cccs-purple-accent"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 mx-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-border/20">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-cccs-purple-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="https://calvary-chapel-christian-school.myhelcim.com/hosted/?token=ac910d51f864624344578c"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-cccs-purple-primary hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Heart className="h-4 w-4" />
              Give
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
