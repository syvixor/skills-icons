<p align="center">
  <img src="https://builder.syvixor.com/apple-touch-icon.png" width="90" height="90" alt="Skills Icons" />
</p>
<h1 align="center">Skills Icons</h1>
<p align="center">
  <a href="https://www.npmjs.com/package/@syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/npm/v/%40syvixor%2Fskills-icons?style=flat-square&label=VERSION&color=%2334A2EB" alt="NPM Version" />
  </a>
  <a href="https://github.com/syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/github/stars/syvixor/skills-icons?style=flat-square&label=STARS&color=%23EBAE34" alt="Github Stars" />
  </a>
  <a href="https://github.com/syvixor/skills-icons/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/syvixor/skills-icons?style=flat-square&label=ISSUES&color=%23F25633" alt="Github Stars" />
  </a>
</p>

<p align="center">
Pamerkan teknologi yang Anda gunakan dengan ikon yang bersih dan dapat disesuaikan, cukup sebutkan teknologi tersebut dengan dipisahkan oleh koma.
</p>

> [!IMPORTANT]
> Kami akan sangat berterima kasih jika Anda bersedia memberikan bintang pada repositori kami! Ini membantu kami meningkatkan visibilitas dan mendukung proyek ini.

### Bahasa yang Tersedia 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
- 🇪🇸 [Català (Catalan)](../ca/README.md)
- 🇮🇹 [Italiano (Italian)](../it/README.md)
- 🇷🇺 [Русский (Russian)](../ru/README.md)
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turkish)](../tr/README.md)
- 🇵🇹 [Português (Portuguese)](../pt/README.md)
- 🇩🇪 [Deutsch (German)](../de/README.md)
- 🇰🇷 [한국어 (Korean)](../ko/README.md)
- 🇯🇵 [日本語 (Japanese)](../ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](../hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](../ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Greek)](../el/README.md)
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 Bahasa Indonesia (Indonesian) ⬅
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### URL Utama 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Contoh ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Pratinjau 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Opsi Konfigurasi 🛠️

| Parameter | Deskripsi | Wajib | Default |
| :--- | :--- | :--- | :--- |
| `i` | Daftar nama ikon yang dipisahkan dengan koma | Ya | / |
| `perline` | Jumlah ikon per baris | Tidak | 15 |
| `radius` | Radius sudut ikon (nilai antara 25 dan 85) | Tidak | 40 |

### Mode Gelap & Terang 🌗

`Skills Icons` kini mendukung deteksi tema otomatis — ikon akan dengan mulus beradaptasi dengan mode gelap 🌙 atau terang ☀️ pada sistem Anda tanpa parameter atau pengaturan manual apa pun.
Perilaku ini didukung oleh media query bawaan `CSS` yaitu `prefers-color-scheme`, yang mendeteksi preferensi tema pengguna saat ini dan menyesuaikan warna SVG secara otomatis.

### Ikon yang Tersedia 🎨

Untuk melihat semua ikon yang tersedia, periksa [URL Builder](https://builder.syvixor.com). Alat ini memungkinkan Anda menelusuri, mencari, dan menyesuaikan ikon dengan mudah.

### Berkontribusi 🎖️

Kami menyambut kontribusi dari siapa pun! Jika Anda ingin membantu, silakan ikuti panduan detail di file [CONTRIBUTING.md](./CONTRIBUTING.md) kami.

#### Cara Berkontribusi

- Tambah Ikon Baru: Ajukan PR (Pull Request) untuk memperluas koleksi ikon kami.
- Perbaikan Bug: Bantu kami mengidentifikasi dan memperbaiki masalah.
- Dokumentasi: Bantu tingkatkan dokumentasi.

#### Persiapan Pengembangan (Development Setup)

```bash
# Clone repositori
git clone https://github.com/syvixor/skills-icons.git

# Instal dependensi
yarn install

# Jalankan server pengembangan
yarn dev

# Jalankan pengujian
yarn test
```

Untuk instruksi lebih lanjut tentang cara memulai, periksa panduan di [CONTRIBUTING.md](./CONTRIBUTING.md).

### Penggunaan Docker 🐳

Bagian ini memberikan instruksi tentang cara membangun dan menjalankan proyek `Skills Icons` menggunakan Docker. Ikuti langkah-langkah di bawah ini untuk mengontainerisasi dan mengelola aplikasi secara efisien.

#### Prasyarat

Sebelum Anda mulai, pastikan Anda telah menginstal hal-hal berikut:

- Docker (versi 18.09 atau lebih tinggi)

#### Membangun Image Docker

Untuk membangun image Docker bagi `Skills Icons`, ikuti langkah-langkah berikut:

1. Buka terminal dan arahkan ke direktori tersebut.
2. Jalankan perintah berikut untuk membangun image:

```bash
docker build -t skills-icons .
# atau
sudo docker build -t skills-icons .
```

#### Menjalankan Container Docker

Setelah image berhasil dibangun, Anda dapat menjalankannya dalam sebuah container:

1. Eksekusi perintah berikut:

```bash
docker run -p 3000:3000 skills-icons
# atau
sudo docker run -p 3000:3000 skills-icons
```

Perintah ini memetakan port 3000 pada mesin host Anda ke port 3000 pada container, yang memungkinkan Anda untuk mengakses `Skills Icons` di http://localhost:3000.

### Permintaan Penghapusan Ikon 🚫

Kami berusaha untuk menghormati semua pedoman merek dan kekayaan intelektual. Jika Anda mewakili perusahaan yang ikonnya disertakan dalam proyek ini dan Anda ingin ikon tersebut dihapus, atau jika Anda yakin kami telah menggunakan ikon dengan cara yang melanggar pedoman merek Anda, silakan buka issue di repositori ini dengan memberikan detail permintaan Anda. Kami akan segera meninjau permintaan Anda dan mengambil tindakan yang sesuai. Kami menghargai pengertian dan kerja sama Anda.

### Dukungan 💝

Jika Anda merasa proyek ini bermanfaat, pertimbangkan untuk:

- Memberikan bintang pada repositori ini
- Membagikannya kepada orang lain
- Berkontribusi pada pengembangannya

### Terima Kasih Kepada Semua Kontributor 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Lisensi 📝

Proyek ini dilisensikan di bawah [MIT License](../../LICENSE)
