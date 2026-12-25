import Image from "next/image";
import Navbar from "./Navbar";
import Terminal from "./Terminal";
import { profil, proyek, pengalaman, keahlian, lainnya } from "./data";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top" className="wrap">
        <div className="hero">
          <div>
            <p className="badge">&gt;_ status: open_to_learn</p>
            <h1>Halo, saya <span className="grad">{profil.nama}</span></h1>
            <p className="peran">{profil.peran}</p>
            <p className="redup">{profil.ringkas}</p>
            <p className="aksi">
              <a className="btn" href="#proyek">Lihat proyek</a>
              <a className="btn garis" href={profil.github} target="_blank" rel="noopener noreferrer">Buka GitHub</a>
            </p>
          </div>
          <div className="ring"><Image src={profil.foto} alt={`Foto ${profil.nama}`} width={600} height={750} preload unoptimized /></div>
        </div>
        <Terminal />

        <section id="proyek">
          <h2><span className="hijau">// </span>Proyek</h2>
          <div className="grid2">
            {proyek.map((p) => (
            <article key={p.nama} className="kartu">
              <Image className="shot" src={p.gambar} alt={`Tampilan ${p.nama}`} width={1200} height={675} unoptimized />
              <h3>henryemily098 / {p.nama}</h3>
              <p className="redup">{p.deskripsi}</p>
              <ul className="chips">{p.fitur.map((f) => <li key={f}>{f}</li>)}</ul>
              <p className="hijau">stack: {p.stack.join(", ")}</p>
              {p.url && (
                <p className="aksi">
                  <a className="btn garis" href={p.url} target="_blank" rel="noopener noreferrer">Buka proyek ↗</a>
                </p>
              )}
            </article>
            ))}
          </div>
        </section>

        <section id="pengalaman">
          <h2><span className="hijau">// </span>Pengalaman kerja</h2>
          <ol className="log">
            {pengalaman.map((k) => (
              <li key={`${k.posisi}-${k.periode}`}>
                <article className="kartu">
                  <span className="hash">{k.periode}{k.tanggal && ` · ${k.tanggal}`}</span>
                  <h3>{k.posisi}</h3>
                  <p className="tempat">@ {k.tempat}</p>
                  <ul className="tugas">{k.tugas.map((t) => <li key={t}>{t}</li>)}</ul>
                  <ul className="chips">{k.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="keahlian">
          <h2><span className="hijau">// </span>Keahlian</h2>
          <dl className="grid2">
            {Object.entries(keahlian).map(([k, v]) => (
              <div key={k} className="kartu">
                <dt>{k}</dt>
                <dd><ul className="chips">{v.map((s) => <li key={s}>{s}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2><span className="hijau">// </span>Latar belakang</h2>
          <dl>
            {lainnya.map(([k, v]) => (
              <div key={v}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="kontak">
        <div className="wrap">
          <h2><span className="hijau">// </span>Mari terhubung</h2>
          <p>{profil.lokasi}</p>
          <p className="tautan">
            <a href={`mailto:${profil.email}`}>{profil.email}</a>
            <a href={profil.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profil.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
