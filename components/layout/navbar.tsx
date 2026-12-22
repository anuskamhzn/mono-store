"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Heart, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { SearchPanel } from "@/components/layout/search-panel";

const navigation = [
  { name: "Shop", href: "/shop" },
  { name: "New Arrivals", href: "/shop?sort=new" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const setCartOpen = useUi((s) => s.setCartOpen);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
        <Container>
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden -ml-2 p-2 text-neutral-900"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-neutral-950 lg:text-3xl"
            >
              MONO.
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm tracking-wide text-neutral-600 transition-colors hover:text-neutral-950"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                className="p-2 text-neutral-700 hover:text-neutral-950 transition-colors"
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" />
              </button>

              <Link
                href="/wishlist"
                className="p-2 text-neutral-700 hover:text-neutral-950 transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-neutral-700 hover:text-neutral-950 transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[10px] font-medium text-white">
                  {count}
                </span>
              </button>
            </div>
          </div>
        </Container>
        {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}

      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-white transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "invisible -translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-neutral-200">
          <Link
            href="/"
            className="font-serif text-2xl tracking-tight"
            onClick={() => setMobileOpen(false)}
          >
            MONO.
          </Link>
          <button
            type="button"
            className="p-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col px-6 pt-10 gap-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-3xl tracking-tight text-neutral-900"
            >
              {item.name}
            </Link>
          ))}

          <div className="mt-8 flex flex-col gap-4 border-t border-neutral-200 pt-8">
            <Link
              href="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-wide text-neutral-600"
            >
              Wishlist
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-wide text-neutral-600"
            >
              Cart
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}