"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Heart, GraduationCap, FileText, Users, Phone, BookOpen, DollarSign, Lightbulb, Award, Briefcase, Globe, Pencil, PencilRuler } from "lucide-react";

const navigationItems = {
  home: [
    { name: "Get To Know Us", href: "/get-to-know-us", icon: Users },
    { name: "Contact Us", href: "/contact", icon: Phone },
  ],
  schools: [
    { name: "Elementary", href: "/schools/elementary", icon: Pencil },
    { name: "Junior High", href: "/schools/jr-high", icon: PencilRuler },
    { name: "High School", href: "/schools/high-school", icon: GraduationCap },
  ],
  admissions: [
    { name: "Apply", href: "/admissions/apply#apply-steps", icon: FileText },
    { name: "Scholarships", href: "/admissions/scholarships", icon: DollarSign },
  ],
  resources: [
    { name: "FACTS SIS", href: "/resources/facts", icon: Lightbulb },
    { name: "K-8 Resources", href: "/resources/k8", icon: BookOpen },
    { name: "HS Resources", href: "/resources/hs", icon: GraduationCap },
    { name: "Alumni", href: "/resources/alumni", icon: Award },
    { name: "Careers", href: "/resources/careers", icon: Briefcase },
    { name: "Parent Portal", href: "https://portal.cccswarriors.org/", icon: Globe, external: true },
  ],
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (menu: string) => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
    setCloseTimeout(timeout);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 relative">
        {/* Blur overlay extending behind entire header - constrained to container */}
        <div className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 top-0 h-24 backdrop-blur-md rounded-b-2xl" />
        <div className="flex h-20 items-center justify-between bg-white/90 backdrop-blur-md rounded-2xl shadow-lg px-6 border border-border/20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/ccs_logo.png"
              alt="CCCS Warriors Shield"
              width={96}
              height={80}
              priority
              className="w-12 h-10 sm:w-16 sm:h-14 md:w-20 md:h-16 lg:w-24 lg:h-20"
            />
            <div className="flex flex-col justify-center items-start sm:items-center">
              <span className="uppercase" style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(12px, 3vw, 34px)', color: '#43274A', letterSpacing: '0.05em', lineHeight: '1em', fontWeight: 400 }}>
                Calvary Christian School
              </span>
              <span className="font-heading font-normal uppercase hidden sm:block" style={{ fontSize: 'clamp(10px, 1.5vw, 18px)', color: '#2D2030', letterSpacing: '-0.03em', lineHeight: '1em' }}>
                Love God • Love People • Love Out Loud
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {/* Home */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('home')}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href="/"
                className="text-sm font-medium text-foreground transition-colors hover:text-cccs-purple-accent"
              >
                Home ▼
              </Link>
              {openDropdown === 'home' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-border/20 py-2" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)' }}>
                  {navigationItems.home.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent transition-colors"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Schools */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('schools')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="text-sm font-medium text-foreground transition-colors hover:text-cccs-purple-accent"
              >
                Schools ▼
              </button>
              {openDropdown === 'schools' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-border/20 py-2" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)' }}>
                  {navigationItems.schools.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent transition-colors"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Admissions */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('admissions')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="text-sm font-medium text-foreground transition-colors hover:text-cccs-purple-accent"
              >
                Admissions ▼
              </button>
              {openDropdown === 'admissions' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-border/20 py-2" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)' }}>
                  {navigationItems.admissions.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent transition-colors"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('resources')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="text-sm font-medium text-foreground transition-colors hover:text-cccs-purple-accent"
              >
                Resources ▼
              </button>
              {openDropdown === 'resources' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-border/20 py-2" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)' }}>
                  {navigationItems.resources.map((item) => {
                    const isExternal = 'external' in item && item.external;
                    const linkProps = isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {};

                    if (isExternal) {
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          {...linkProps}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent transition-colors"
                        >
                          <item.icon className="h-4 w-4" />
                          {item.name}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent transition-colors"
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Give Button - Red styling */}
            <a
              href="https://calvary-chapel-christian-school.myhelcim.com/hosted/?token=ac910d51f864624344578c"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2 text-sm font-medium text-red-600 border-2 border-red-600 rounded-md hover:bg-red-600 hover:text-white transition-colors"
            >
              <Heart className="h-4 w-4 fill-red-600" />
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
        <div className="lg:hidden mt-2 mx-4 bg-white rounded-2xl shadow-lg border border-border/20">
          <div className="space-y-1 px-4 pb-3 pt-2">
            <Link
              href="/"
              className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-cccs-purple-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            {/* Schools Dropdown */}
            <div className="space-y-1">
              <div className="px-3 py-2 text-base font-medium text-foreground">
                Schools
              </div>
              {navigationItems.schools.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-6 py-2 text-sm text-gray-500 hover:bg-muted hover:text-cccs-purple-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="px-3 py-2">
              <p className="text-sm font-medium text-foreground mb-2">Admissions</p>
              <div className="ml-4 space-y-2">
                {navigationItems.admissions.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 text-sm text-gray-500 hover:text-cccs-purple-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="px-3 py-2">
              <p className="text-sm font-medium text-foreground mb-2">Resources</p>
              <div className="ml-4 space-y-2">
                {navigationItems.resources.map((item) => {
                  const isExternal = 'external' in item && item.external;
                  const linkProps = isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {};

                  if (isExternal) {
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        {...linkProps}
                        className="flex items-center gap-3 text-sm text-gray-500 hover:text-cccs-purple-accent"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 text-sm text-gray-500 hover:text-cccs-purple-accent"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
            <a
              href="https://calvary-chapel-christian-school.myhelcim.com/hosted/?token=ac910d51f864624344578c"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-red-600 hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Heart className="h-4 w-4 fill-red-600" />
              Give
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
