"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/site";
import { ArticleSearch } from "./ArticleSearch";

// Same lettering as the logo.
const slab = localFont({
  src: "../fonts/alfa-slab-one-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  preload: false,
});

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // A modal <dialog> keeps focus inside the menu and closes on Escape or Back.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!isOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    // The menu is hidden on desktop widths, so don't leave the page locked.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => desktop.matches && onClose();
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen, onClose]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-background text-foreground open:flex lg:open:hidden transition-opacity duration-200 starting:open:opacity-0 motion-reduce:transition-none"
    >
      {/* Lines up with the page header, so the logo and button don't move */}
      <div className="flex shrink-0 items-center justify-between border-b-2 px-4 md:mx-20">
        <Link href="/" className="py-8" onClick={onClose}>
          <Image
            src="/images/numbers-and-nostalgia-logo.svg"
            alt="Numbers & Nostalgia logo"
            width={220}
            height={66}
          />
        </Link>
        <button
          type="button"
          autoFocus
          aria-label="Close menu"
          onClick={onClose}
          className="flex size-14 items-center justify-center rounded-lg border-3 border-foreground"
        >
          <X size={34} strokeWidth={2.75} aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-6 pb-8 md:mx-20">
        <ArticleSearch onSelect={onClose} />

        <nav aria-label="Main" className="mt-6">
          <ol className="space-y-3">
            {links.map(({ href, label }, i) => {
              const current =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={current ? "page" : undefined}
                    className={`${slab.className} flex items-stretch gap-1.5 rounded-lg bg-foreground p-1.5 text-2xl active:opacity-80`}
                  >
                    <span
                      aria-hidden
                      className={`flex w-14 items-center justify-center rounded ${
                        current
                          ? "bg-accent text-[#f7f2e6]"
                          : "bg-background text-foreground"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 rounded bg-background px-4 py-3.5 text-foreground">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-auto flex gap-8 pt-8 text-base">
          <Link
            href="/contact"
            onClick={onClose}
            className="py-2 underline underline-offset-4"
          >
            Contact
          </Link>
          <a
            href={SOCIAL_LINKS[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 underline underline-offset-4"
          >
            YouTube
          </a>
        </div>
      </div>
    </dialog>
  );
}
