"use client";

import { useState } from "react";
import { profil, proyek, pengalaman, keahlian } from "../updates/7/app/data";

const perintah: Record<string, string> = {
  help: "whoami  skills  projects  experience  contact  clear",
  whoami: `${profil.nama}\n${profil.peran}\n${profil.lokasi}`,
  skills: Object.entries(keahlian).map(([k, v]) => `${k.padEnd(10)} ${v.join(", ")}`).join("\n"),
  projects: proyek.map((p) => `${p.nama}: ${p.deskripsi}${p.url ? `\n${p.url}` : ""}`).join("\n"),
  experience: pengalaman.map((k) => `${k.periode}  ${k.posisi}`).join("\n"),
  contact: `email    ${profil.email}\ngithub   ${profil.github}\nlinkedin ${profil.linkedin}`,
};

export default function Terminal() {
  const [log, setLog] = useState([{ cmd: "whoami", out: perintah.whoami }]);
  const [teks, setTeks] = useState("");

  function jalankan(input: string) {
    const cmd = input.trim().toLowerCase();
    setTeks("");
    if (!cmd) return;
    if (cmd === "clear") return setLog([]);
    const out = Object.hasOwn(perintah, cmd) ? perintah[cmd] : `command not found: ${cmd}. Coba "help".`;
    setLog((l) => [...l, { cmd, out }]);
  }

  return (
    <div className="term">
      <div className="bar"><i /><i /><i /><span>rasyid@telkom: ~</span></div>
      <div className="layar" aria-live="polite" ref={(el) => { if (el && log.length > 1) el.scrollTop = el.scrollHeight; }}>
        {log.map((b, i) => (
          <div key={i}>
            <p><b>$</b> {b.cmd}</p>
            <pre>{b.out}</pre>
          </div>
        ))}
        <label>
          <b>$</b>
          <input value={teks} onChange={(e) => setTeks(e.target.value)} onKeyDown={(e) => e.key === "Enter" && jalankan(teks)} placeholder="ketik help lalu Enter" aria-label="Perintah terminal" autoComplete="off" spellCheck={false} />
        </label>
      </div>
      <div className="cepat">
        {["help", "skills", "projects", "experience", "contact"].map((c) => <button key={c} onClick={() => jalankan(c)}>{c}</button>)}
      </div>
    </div>
  );
}
