"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Monogram } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#proyek", label: "Proyek" },
  { href: "/#keahlian", label: "Keahlian" },
  { href: "/#perjalanan", label: "Perjalanan" },
  { href: "/#sertifikat", label: "Sertifikat" },
  { href: "/#kontak", label: "Kontak" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40 });
  const close = () => setOpen(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 80) setHidden(false);
    else if (Math.abs(delta) > 4) setHidden(delta > 0);
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Pengganti scrollbar yang disembunyikan. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-route print:hidden"
      />
      <motion.header
        className="sticky top-0 z-40 bg-paper print:hidden"
        initial={false}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.32, ease: [0.3, 0, 0.1, 1] }}
        onFocusCapture={(event) => event.target.matches(":focus-visible") && setHidden(false)}
        onKeyDown={(event) => event.key === "Escape" && close()}
      >
        <div className="shell flex h-16 items-center justify-between">
          <Link href="/" onClick={close} aria-label="Ammar, ke beranda" className="-m-2 p-2">
            <Monogram className="h-9" />
          </Link>
          <div className="flex items-center gap-2 lg:gap-4">
            <nav aria-label="Utama" className="hidden items-center gap-6 md:flex lg:gap-8">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="py-2 transition-colors hover:text-route">
                  {link.label}
                </Link>
              ))}
              <Link href="/cv" className="btn btn-solid">
                <FileText className="icon" aria-hidden="true" />
                CV
              </Link>
            </nav>
            <ThemeToggle />
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full hover:bg-shoal md:hidden"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div id="menu" className="absolute inset-x-0 top-full md:hidden">
          <AnimatePresence>
            {open && (
              <motion.nav
                aria-label="Menu"
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.28, ease: [0.3, 0, 0.1, 1] }}
                className="overflow-hidden bg-paper shadow-[0_30px_24px_-24px_rgb(8_16_28/0.5)]"
              >
                <div className="shell pb-6">
                  {[...links, { href: "/cv", label: "CV" }].map((link) => (
                    <Link key={link.href} href={link.href} onClick={close} className="block py-3 text-xl">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </MotionConfig>
  );
}
