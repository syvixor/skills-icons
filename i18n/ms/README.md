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
Tunjukkan tumpukan teknologi anda dengan ikon yang bersih dan boleh disesuaikan, hanya senaraikan teknologi yang anda gunakan, dipisahkan dengan koma.
</p>

> [!IMPORTANT]
> Kami sangat menghargai jika anda mempertimbangkan untuk memberi bintang pada repositori kami! Ini membantu kami mendapatkan keterlihatan repositori dan menyokong projek ini.

### Bahasa yang Tersedia 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](./i18n/zh/README.md)
- 🇪🇸 [Español (Spanish)](./i18n/es/README.md)
- 🇪🇸 [Català (Catalan)](./i18n/ca/README.md)
- 🇮🇹 [Italiano (Italian)](./i18n/it/README.md)
- 🇷🇺 [Русский (Russian)](./i18n/ru/README.md)
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turkish)](./i18n/tr/README.md)
- 🇵🇹 [Português (Portuguese)](./i18n/pt/README.md)
- 🇩🇪 [Deutsch (German)](./i18n/de/README.md)
- 🇰🇷 [한국어 (Korean)](./i18n/ko/README.md)
- 🇯🇵 [日本語 (Japanese)](./i18n/ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](./i18n/hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](./i18n/ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Greek)](./i18n/el/README.md)
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](./i18n/pt-BR/README.md)
- 🇲🇾 Bahasa Melayu (Malay) ⬅
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### Pautan Utama 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Contoh ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Pratonton 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Pilihan Konfigurasi 🛠️

| Parameter | Huraian                                     | Diperlukan | Lalai |
| --------- | ----------------------------------------------- | -------- | ------- |
| `i`       | Senarai nama ikon yang dipisahkan dengan koma   | Yes      | /       |
| `perline` | Bilangan ikon setiap baris                      | No       | 15      |
| `radius`  | Jejari sudut ikon (nilai antara 25 dan 85)      | No       | 40      |

### Mod Cerah & Gelap 🌗

`Skills Icons` kini menyokong pengesanan tema secara automatik — ikon akan menyesuaikan diri dengan lancar mengikut mod gelap 🌙 atau cerah ☀️ sistem anda tanpa sebarang parameter atau tetapan manual.

Gelagat ini dikuasakan oleh *media query* terbina dalam `CSS` iaitu `prefers-color-scheme`, yang mengesan pilihan tema semasa pengguna dan melaraskan warna SVG sewajarnya.

### Ikon Tersedia 🎨

Untuk melihat semua ikon yang tersedia, sila layari [URL Builder](https://builder.syvixor.com). Ia membolehkan anda menyemak imbas, mencari dan menyesuaikan ikon dengan mudah.

### Menyumbang 🎖️

Kami mengalu-alukan sumbangan daripada sesiapa sahaja! Jika anda ingin membantu, sila ikuti garis panduan terperinci dalam fail [CONTRIBUTING.md](./CONTRIBUTING.md) kami.

#### Cara untuk Menyumbang

- Tambah Ikon Baharu: Hantar PR untuk mengembangkan koleksi ikon.
- Pembaikan Pepijat: Bantu kami mengenal pasti dan membaiki masalah.
- Dokumentasi: Bantu menambah baik dokumentasi.

#### Persediaan Pembangunan

```bash
# Klon repositori
git clone https://github.com/syvixor/skills-icons.git

# Pasang dependensi
yarn install

# Jalankan pelayan pembangunan
yarn dev

# Jalankan ujian
yarn test
```

Untuk arahan lanjut mengenai cara bermula, sila lihat garis panduan dalam [CONTRIBUTING.md](./CONTRIBUTING.MD).

### Penggunaan Docker 🐳

Bahagian ini menyediakan arahan untuk membina dan menjalankan projek `Skills Icons` menggunakan Docker. Ikuti langkah-langkah di bawah untuk melakukan kontenaan dan mengurus aplikasi tersebut dengan cekap.

#### Prasyarat

Sebelum anda bermula, pastikan anda telah memasang perkara berikut:

- Docker (versi 18.09 atau lebih tinggi)

#### Membina Imej Docker

Untuk membina imej Docker bagi `Skills Icons`, ikuti langkah-langkah berikut:

1. Buka terminal dan navigasi ke direktori tersebut.
2. Jalankan arahan berikut untuk membina imej:

```bash
docker build -t skills-icons .
# or
sudo docker build -t skills-icons .
```

#### Menjalankan Docker Container

Setelah imej dibina, anda boleh menjalankannya di dalam bekas (container):

1. Jalankan arahan berikut:

```bash
docker run -p 3000:3000 skills-icons
# or
sudo docker run -p 3000:3000 skills-icons
```

Arahan ini memetakan port 3000 mesin hos anda kepada port 3000 bekas (container), membolehkan anda mengakses `Skills Icons` di http://localhost:3000.

### Permintaan Penyingkiran Ikon 🚫

Kami berusaha untuk mematuhi semua garis panduan penjenamaan dan hak harta intelek. Jika anda mewakili syarikat yang ikonnya disertakan dalam projek ini dan anda ingin ikon tersebut dikeluarkan, atau jika anda berpendapat bahawa kami telah menggunakan ikon tersebut dengan cara yang melanggar garis panduan penjenamaan anda, sila buka satu isu (issue) pada repositori ini dengan menyatakan butiran permintaan anda. Kami akan menyemak permintaan anda dengan segera dan mengambil tindakan yang sewajarnya. Kami menghargai kefahaman dan kerjasama anda.

### Sokong 💝

Jika anda mendapati projek ini bermanfaat, pertimbangkan untuk:

- Memberikan 'star' pada repositori ini
- Berkongsinya dengan orang lain
- Menyumbang kepada pembangunannya

### Terima kasih kepada semua penyumbang. 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### License 📝

Projek ini dilesenkan di bawah [MIT License](../../LICENSE)
