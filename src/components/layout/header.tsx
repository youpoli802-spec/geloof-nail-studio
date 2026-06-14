"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { uk } from "@/lib/i18n";

const NAV_LINKS = [
  { href: "/", label: uk.nav.home },
  { href: "/services", label: uk.nav.services },
  { href: "/portfolio", label: uk.nav.portfolio },
  { href: "/reviews", label: uk.nav.reviews },
  { href: "/contact", label: uk.nav.contact },
];

const FEATURE_LINKS = [
  { href: "/ai-design", label: uk.nav.aiDesign },
  { href: "/try-on", label: uk.nav.tryOn },
  { href: "/membership", label: uk.nav.membership },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "glass py-3 shadow-sm" : "bg-transparent py-5"
      )}
    >
      <div className="container-luxury flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-display text-2xl font-light tracking-widest text-charcoal">
            GELOOF
          </span>
          <span className="hidden sm:inline text-gold text-xs tracking-[0.3em] uppercase">
            Nail Studio
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal/70 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/account">{uk.nav.account}</Link>
          </Button>
          <Button variant="luxury" size="default" asChild>
            <Link href="/booking">{uk.common.bookNow}</Link>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-charcoal"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={uk.common.toggleMenu}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 top-[60px] bg-beige/98 backdrop-blur-xl z-40"
          >
            <nav className="flex flex-col p-6 gap-1">
              {[...NAV_LINKS, ...FEATURE_LINKS].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-3 text-lg font-display text-charcoal hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <Button variant="outline" asChild className="w-full">
                  <Link href="/account" onClick={() => setIsMobileOpen(false)}>
                    {uk.nav.account}
                  </Link>
                </Button>
                <Button variant="luxury" asChild className="w-full">
                  <Link href="/booking" onClick={() => setIsMobileOpen(false)}>
                    {uk.common.bookAppointment}
                  </Link>
                </Button>
              </div>
              <p className="mt-8 text-sm text-muted-foreground text-center">
                {SITE_CONFIG.phone}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
