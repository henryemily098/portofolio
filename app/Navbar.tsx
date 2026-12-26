"use client";

import { useEffect, useState } from "react";
import { profil } from "./data";

const menu = [
  ["#tentang", "Tentang"],
  ["#proyek", "Proyek"],
  ["#pengalaman", "Pengalaman"],
  ["#keahlian", "Skills"],
  ["#kontak", "Kontak"],
];

export default function Navbar() {
  const [buka, setBuka] = useState(false);

  // Saat sidebar terbuka: kunci scroll, tutup dengan Esc atau saat layar melebar.
  useEffect(() => {
    if (!buka) return;
    const lebar = window.matchMedia("(min-width: 768px)");
    const tutup = () => setBuka(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && tutup();
    window.addEventListener("keydown", esc);
    lebar.addEventListener("change", tutup);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      lebar.removeEventListener("change", tutup);
      document.body.style.overflow = "";
    };
  }, [buka]);

  const links = menu.map(([href, label]) => (
    <a key={href} href={href} onClick={() => setBuka(false)}>{label}</a>
  ));

  return (
    <>
      <header className="top">
        <div className="wrap nav">
          <a href="#top" aria-label={profil.nama}><b className="logo">&lt;RASYID /&gt;</b></a>
          <nav className="desktop">{links}</nav>
          <button className="burger" onClick={() => setBuka(true)} aria-label="Buka menu" aria-expanded={buka} aria-controls="sidebar">☰</button>
        </div>
      </header>

      {/* Di luar header, karena backdrop-filter membuat elemen fixed di dalamnya terkurung */}
      <div className={`tirai ${buka ? "buka" : ""}`} onClick={() => setBuka(false)} />
      <aside id="sidebar" className={`sidebar ${buka ? "buka" : ""}`}>
        <button className="burger" onClick={() => setBuka(false)} aria-label="Tutup menu">✕</button>
        <nav>{links}</nav>
      </aside>
    </>
  );
}
