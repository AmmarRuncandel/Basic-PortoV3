"use client";

import Link from "next/link";
import { useState } from "react";
import { Monogram } from "./Monogram";

const links = [
  { href: "/#proyek", label: "Proyek" },
  { href: "/#keahlian", label: "Keahlian" },
  { href: "/#perjalanan", label: "Perjalanan" },
  { href: "/#sertifikat", label: "Sertifikat" },
  { href: "/#kontak", label: "Kontak" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 bg-paper print:hidden"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" onClick={close} aria-label="Ammar, ke beranda" className="-m-2 p-2">
          <Monogram className="h-9" />
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 transition-colors hover:text-route">
              {link.label}
            </Link>
          ))}
          <Link href="/cv" className="btn btn-solid">
            Lihat CV
          </Link>
        </nav>
        <button
          type="button"
          className="btn btn-quiet md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>
      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="shell absolute inset-x-0 top-full bg-paper pb-6 shadow-[0_12px_24px_-12px_rgb(21_35_59/0.35)] md:hidden"
      >
        {[...links, { href: "/cv", label: "CV" }].map((link) => (
          <Link key={link.href} href={link.href} onClick={close} className="block py-3 text-xl">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
