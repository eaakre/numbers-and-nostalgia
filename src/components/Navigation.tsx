"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArticleSearch } from "./ArticleSearch";
import { Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import Image from "next/image";

const LINKS = [
  { href: "/articles", label: "Articles" },
  { href: "/categories", label: "Categories" },
  { href: "/authors", label: "Authors" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = useCallback(() => setIsOpen(false), []);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <nav
        className={`bg-primary sticky top-0 z-50 md:px-20 transition-transform duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 border-b-2 flex items-center justify-between relative">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold py-8">
            <Image
              src="/images/numbers-and-nostalgia-logo.svg"
              alt="Numbers & Nostalgia logo"
              width={220}
              height={66}
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-primary-hover">
                {label}
              </Link>
            ))}
            <div className="w-56">
              <ArticleSearch />
            </div>
          </div>

          <button
            type="button"
            className="lg:hidden flex size-14 items-center justify-center rounded-lg border-3 border-foreground"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={34} strokeWidth={2.75} aria-hidden />
          </button>
        </div>
      </nav>
      <MobileMenu isOpen={isOpen} onClose={closeMenu} links={LINKS} />
    </>
  );
}
