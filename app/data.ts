import fotoDiri from "@/assets/20250724_165740_006.jpg";
import circusBaby from "@/assets/circusbaby-banner.jpeg";

// Semua isi website ada di sini. Edit file ini saja untuk memperbarui teks.
export const profil = {
  nama: "Rasyid Ridlo",
  peran: "Mahasiswa Informatika dan pengembang aplikasi web",
  ringkas:
    "Saya membangun aplikasi web dan bot Discord dari frontend sampai database, serta mendampingi praktikum dan perkuliahan pemrograman di Telkom University.",
  lokasi: "Bogor, Jawa Barat",
  email: "9c.rasyidridlo@gmail.com",
  github: "https://github.com/henryemily098",
  linkedin: "https://www.linkedin.com/in/rasyid-ridlo-3344b9258/",
  foto: fotoDiri.src,
};

// Tambah proyek baru dengan menyalin satu blok { ... } di dalam array ini.
export const proyek = [
  {
    nama: "Glitchtrap",
    deskripsi:
      "Bot Discord serbaguna bertema Five Nights at Freddy’s yang saya bangun seorang diri dan digunakan di 100 server.",
    fitur: ["Konfigurasi server", "Moderasi", "Sistem leveling", "Pemutar musik", "Command kustom", "Pemrosesan real-time"],
    stack: ["Next.js", "Spring Boot", "Discord.js", "PostgreSQL"],
    gambar: "/img/glitchtrap.svg",
    url: ""
  },
  {
    nama: "Circus Baby Minigames",
    deskripsi:
      "Waktunya berbagi keceriaan! Bantu Circus Baby berlari, melompat, dan membagikan cupcake lezat kepada semua anak sebelum pesta berakhir!",
    fitur: ["Minigames", "Five Nights at Freddy's", "Sister Location", "Circus Baby"],
    stack: ["ReactJS"],
    gambar: circusBaby.src,
    url: "https://circusbaby.rasyidridlo.my.id/"
  }
];

export const pengalaman = [
  {
    posisi: "Asisten Praktikum Algoritma Pemrograman 1 dan Struktur Data",
    tempat: "Informatics Lab, Telkom University",
    periode: "Semester Ganjil 2026/2027",
    tanggal: "September 2026 - Januari 2026",
    tugas: [
      "Membimbing 13 mahasiswa di dua kelas praktikum.",
      "Menilai tugas dan laporan praktikum serta membantu proses debugging.",
    ],
    tags: ["Linked List", "Stack", "Queue", "Tree"],
  },
  {
    posisi: "Asisten Dosen Pemrograman Berorientasi Objek",
    tempat: "Fakultas Informatika, Telkom University",
    periode: "Semester Ganjil 2026/2027",
    tanggal: "September 2026 - Januari 2026",
    tugas: [
      "Mendampingi dosen di dua kelas dengan total sekitar 80 mahasiswa.",
      "Menilai tugas dan evaluasi serta membuka sesi pendampingan dan tanya-jawab.",
    ],
    tags: ["OOP", "Java"],
  },
  {
    posisi: "Asisten Praktikum Algoritma Pemrograman 2",
    tempat: "Informatics Lab, Telkom University",
    periode: "Semester Genap 2025/2026",
    tanggal: "Februari 2026 - Juli 2026",
    tugas: [
      "Membimbing 14 mahasiswa di dua kelas praktikum.",
      "Menilai tugas dan laporan praktikum serta membantu proses debugging.",
    ],
    tags: ["Fungsi", "Prosedur", "Tipe Bentukan", "Array", "Searching", "Sorting"],
  },
];

export const keahlian = {
  Bahasa: ["Python", "JavaScript", "Java", "C/C++", "C#", "GoLang"],
  Framework: ["Next.js", "Spring Boot", "Node.js (Discord.js)"],
  Data: ["Pandas", "NumPy", "PostgreSQL"],
  Tools: ["Git", "GitHub", "Docker"],
};

export const lainnya = [
  ["Pendidikan", "S1 Informatika, Telkom University (2024 – sekarang), IPK 3.7"],
  ["", "SMA Ummul Quro Bogor (2021 – 2024)"],
  ["Organisasi", "Anggota divisi Entrepreneur dan Event, IMASC Telkom University (2025/2026). Bertugas di Logistik untuk Marketing Class, Marketing Goes To Campus, dan Marlin."],
  ["Bahasa", "Indonesia (native), Inggris (intermediate)"],
];
