"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  menu?: boolean;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Technologies", href: "/#technologies" },
  // { label: "Blog", href: "/#blog" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", isMenuOpen);

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header sticky top-0 z-50 px-4 py-2" data-site-header>
      <nav className="site-nav mx-auto grid h-[68px] max-w-[1480px] grid-cols-[220px_1fr_auto] items-center gap-8 px-5 lg:px-7">
        <Link className="header-logo-link flex items-center" href="/">
          <Image
            alt="TechSpiderHunter logo"
            className="header-logo h-[48px] max-h-[48px] w-auto max-w-[190px] object-contain object-left"
            height={515}
            unoptimized
            priority
            src="/techspiderhunter-header-logo.png"
            width={960}
          />
        </Link>

        <div className="nav-menu hidden items-center justify-center gap-1 text-sm font-bold text-[#07142B] lg:flex">
          {navItems.map((item, index) => (
            <Link
              className={`nav-link group relative flex items-center gap-1.5 transition-colors hover:text-[#C99317] ${
                index === 0 ? "text-[#C99317]" : ""
              }`}
              href={item.href}
              key={item.label}
            >
              {item.label}
              {item.menu ? <ChevronDown className="h-4 w-4" /> : null}
              <span
                className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-[#C99317] transition-all duration-300 ${
                  index === 0 ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        <Link className="nav-contact hidden items-center gap-3 md:flex" href="/#contact">
          Contact Us
          <ArrowUpRight className="h-5 w-5" />
        </Link>

        <button
          aria-controls="mobile-site-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen((current) => !current)}
          type="button"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <button
        aria-label="Close navigation menu"
        className={`mobile-menu-backdrop${isMenuOpen ? " is-open" : ""}`}
        onClick={() => setIsMenuOpen(false)}
        type="button"
      />

      <aside
        aria-hidden={!isMenuOpen}
        className={`mobile-site-menu${isMenuOpen ? " is-open" : ""}`}
        id="mobile-site-menu"
      >
        <div className="mobile-site-menu-head">
          <Image
            alt="TechSpiderHunter logo"
            className="h-[44px] max-h-[44px] w-auto max-w-[164px] object-contain object-left"
            height={515}
            priority
            src="/techspiderhunter-header-logo.png"
            unoptimized
            width={960}
          />
          <button
            aria-label="Close navigation menu"
            className="mobile-menu-close"
            onClick={() => setIsMenuOpen(false)}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mobile-site-links">
          {navItems.map((item) => (
            <Link href={item.href} key={item.label} onClick={() => setIsMenuOpen(false)}>
              <span>{item.label}</span>
              {item.menu ? <ChevronDown className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
            </Link>
          ))}
        </div>

        <Link className="mobile-site-contact" href="/#contact" onClick={() => setIsMenuOpen(false)}>
          Contact Us
          <ArrowUpRight className="h-5 w-5" />
        </Link>
      </aside>
    </header>
  );
}
