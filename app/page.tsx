import Image from "next/image";
import Navbar from "./Navbar";
import ContactForm from "./ContactForm";
import { profil, proyek, pengalaman, keahlian, tentang, latar, sertifikat, testimoni } from "./data";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top" className="wrap">
        <div className="hero">
          <div>
            <h1>Halo, saya <span className="grad">{profil.nama}</span></h1>
            <p className="peran">{profil.peran}</p>
            <p className="redup">{profil.ringkas}</p>
            <p className="aksi">
              <a className="btn" href="#proyek">Lihat proyek</a>
              {profil.cv && <a className="btn garis" href={profil.cv} download>Unduh CV</a>}
              <a className="btn garis" href={profil.github} target="_blank" rel="noopener noreferrer">Buka GitHub</a>
            </p>
          </div>
          {profil.foto && (
            <div className="ring"><Image src={profil.foto} alt={`Foto ${profil.nama}`} width={600} height={750} preload unoptimized /></div>
          )}
        </div>

        <section id="tentang">
          <h2><span className="hijau">// </span>Tentang saya</h2>
          {tentang.map((t) => <p key={t} className="redup">{t}</p>)}
          <dl className="latar">
            {latar.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>

        <section id="proyek">
          <h2><span className="hijau">// </span>Proyek</h2>
          <div className="grid2">
            {proyek.map((p) => (
            <article key={p.nama} className="kartu">
              {p.gambar && <Image className="shot" src={p.gambar} alt={`Tampilan ${p.nama}`} width={1200} height={675} unoptimized />}
              <h3>henryemily098 / {p.nama}</h3>
              <p className="redup">{p.deskripsi}</p>
              <dl className="kasus">
                <dt>Tantangan</dt><dd>{p.tantangan}</dd>
                <dt>Peran</dt><dd>{p.peran}</dd>
                <dt>Hasil</dt><dd>{p.hasil}</dd>
              </dl>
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
          <h2><span className="hijau">// </span>Skills</h2>
          <dl className="grid2">
            {Object.entries(keahlian).map(([k, v]) => (
              <div key={k} className="kartu">
                <dt>{k}</dt>
                <dd><ul className="chips">{v.map((s) => <li key={s}>{s}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        {sertifikat.length > 0 && (
          <section id="sertifikat">
            <h2><span className="hijau">// </span>Sertifikasi dan penghargaan</h2>
            <div className="grid2">
              {sertifikat.map((s) => (
                <article key={s.nama} className="kartu">
                  {s.gambar && <Image className="shot" src={s.gambar} alt={s.nama} width={1200} height={850} unoptimized />}
                  <h3>{s.nama}</h3>
                  <p className="redup">{s.penerbit} · {s.tahun}</p>
                  {s.url && <a className="hijau" href={s.url} target="_blank" rel="noopener noreferrer">Lihat ↗</a>}
                </article>
              ))}
            </div>
          </section>
        )}

        {testimoni.length > 0 && (
          <section id="testimoni">
            <h2><span className="hijau">// </span>Testimoni</h2>
            <div className="grid2">
              {testimoni.map((t) => (
                <figure key={t.nama} className="kartu">
                  {t.foto && <Image className="avatar" src={t.foto} alt={t.nama} width={64} height={64} unoptimized />}
                  <blockquote>“{t.kutipan}”</blockquote>
                  <figcaption className="redup">{t.nama}, {t.jabatan}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer id="kontak">
        <div className="wrap">
          <h2><span className="hijau">// </span>Mari terhubung</h2>
          <p>{profil.lokasi}</p>
          <ContactForm />
          <p className="tautan">
            <a href={`mailto:${profil.email}`}>{profil.email}</a>
            <a href={profil.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profil.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {profil.cv && <a href={profil.cv} download>CV</a>}
          </p>
        </div>
      </footer>
    </>
  );
}
