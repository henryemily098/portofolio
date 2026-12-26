"use client";

import { profil } from "./data";

// Tanpa backend: tombol kirim membuka aplikasi email pengunjung.
export default function ContactForm() {
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subjek = encodeURIComponent(`Pesan portofolio dari ${f.get("nama")}`);
        const isi = encodeURIComponent(String(f.get("pesan")));
        window.location.href = `mailto:${profil.email}?subject=${subjek}&body=${isi}`;
      }}
    >
      <label>Nama<input name="nama" required /></label>
      <label>Pesan<textarea name="pesan" rows={5} required /></label>
      <button className="btn" type="submit">Kirim lewat email</button>
    </form>
  );
}
