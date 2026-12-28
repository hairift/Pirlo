<div align="center">
<img src="docs/pirlo.svg" alt="Maskot Pirlo, kucing belang berwarna kayu manis" width="116">

# Pirlo

**Klien API desktop untuk menyusun, mengirim, dan menguji permintaan dari satu ruang kerja.**

[![Versi](https://img.shields.io/badge/versi-1.1.0-99421f)](https://github.com/hairift/Pirlo/releases/tag/v1.1.0)
[![Windows](https://github.com/hairift/Pirlo/actions/workflows/windows.yml/badge.svg)](https://github.com/hairift/Pirlo/actions/workflows/windows.yml)
[![Lisensi MIT](https://img.shields.io/badge/lisensi-MIT-654c40)](LICENSE)

[Unduh untuk Windows](https://github.com/hairift/Pirlo/releases/latest) · [Panduan Indonesia](docs/PANDUAN.md) · [Perubahan](CHANGELOG.md) · [Laporkan masalah](https://github.com/hairift/Pirlo/issues)

<img src="docs/galeri/request-editor.png" alt="Editor POST, badan JSON, respons 200 OK dan hasil tes di Pirlo" width="1000">
</div>

## Dari URL ke laporan

Tempel URL atau cURL lalu tekan Enter. Lihat isi respons, tambahkan pemeriksaan di **Scripts**, lalu simpan permintaan ke koleksi. Jalankan seluruh koleksi melalui **Collection runner** untuk mengetahui permintaan mana yang gagal. Pirlo tidak memerlukan akun atau sinkronisasi awan.

| Fitur | Yang bisa Anda kerjakan |
| --- | --- |
| Permintaan | Uji HTTP, GraphQL, SOAP, gRPC, WebSocket, Socket.IO, SSE, MCP dan AI. |
| Contoh kode | Salin permintaan HTTP, GraphQL atau AI sebagai kode siap pakai dalam 14 pilihan bahasa dan pustaka. |
| Pesan | Kirim dan baca pesan Kafka, NATS, MQTT atau RabbitMQ. |
| Koleksi | Impor Postman, Insomnia, Bruno, OpenAPI, AsyncAPI, HAR dan WSDL. Tinjau perubahan YAML lewat Git. |
| Lingkungan | Pilih variabel per lingkungan, kelola cookie, autentikasi, sertifikat dan referensi rahasia. |
| Pengujian | Gunakan skrip, riwayat, laporan, contoh respons, server tiruan, proksi, pemeriksaan OpenAPI dan pengujian beban k6. |
| Otomasi | Jalankan koleksi dari CLI, hasilkan dokumentasi statis dan hubungkan alat MCP. |
| AI opsional | Hubungkan Ptero AI, model lokal, penyedia kompatibel OpenAI, Claude Code atau Codex. |

## Tampilan Pirlo

Gunakan bilah atas untuk berpindah dari koleksi ke riwayat, agen atau alat pengujian. Pada layar lebar, Anda bisa menyunting permintaan sambil membaca respons di sebelahnya. [Pelajari tata letak dan pintasan](docs/PANDUAN.md#ruang-kerja).

| Susu karamel | Kopi kayu manis |
| --- | --- |
| ![Tema terang](docs/galeri/pirlo-terang.png) | ![Tema gelap](docs/galeri/pirlo-gelap.png) |

Tombol setengah lingkaran memindahkan tema dengan efek tinta. Ikon orang membuka pilihan kontras tinggi, palet biru dan jingga untuk buta warna, serta pengurangan gerakan. Pengguna yang mematikan animasi di sistem juga dapat mengganti tema tanpa efek tinta.

## Galeri

Tangkapan berikut berasal dari antarmuka Pirlo di Chromium dengan data simulasi. Status pengujian pada gambar menggambarkan skenario contoh.

<details>
<summary><strong>Buka seluruh 41 tangkapan layar Pirlo</strong></summary>

### Autentikasi Bearer

![Autentikasi Bearer](docs/galeri/auth-bearer.png)

### Pengambilan token OAuth 2.0

![Pengambilan token OAuth 2.0](docs/galeri/auth-oauth2-token-fetch.png)

### Peringatan ekspor cadangan

![Peringatan ekspor cadangan](docs/galeri/backup-export-warning.png)

### Keamanan peramban

![Keamanan peramban](docs/galeri/browser-security.png)

### Cuplikan kode

![Cuplikan kode](docs/galeri/code-snippets.png)

### Pengaturan koleksi

![Pengaturan koleksi](docs/galeri/collection-defaults.png)

### Hasil pengujian koleksi

![Hasil pengujian koleksi](docs/galeri/collection-runner-results.png)

### Penyimpanan cookie

![Penyimpanan cookie](docs/galeri/cookie-jar-populated.png)

### Lingkungan dan variabel

![Lingkungan dan variabel](docs/galeri/environments-panel.png)

### Ruang kerja Git

![Ruang kerja Git](docs/galeri/git-workspace.png)

### Pencarian global

![Pencarian global](docs/galeri/global-search.png)

### Header permintaan

![Header permintaan](docs/galeri/headers-tab.png)

### Detail riwayat

![Detail riwayat](docs/galeri/history-detail.png)

### Riwayat permintaan

![Riwayat permintaan](docs/galeri/history.png)

### Impor Postman

![Impor Postman](docs/galeri/import-postman.png)

### Aksesibilitas

![Aksesibilitas](docs/galeri/pirlo-akses.png)

### Tema gelap

![Tema gelap](docs/galeri/pirlo-gelap.png)

### Tema terang

![Tema terang](docs/galeri/pirlo-terang.png)

### Transisi tinta

![Transisi tinta](docs/galeri/pirlo-tinta.png)

### Editor permintaan

![Editor permintaan](docs/galeri/request-editor.png)

### GraphQL

![GraphQL](docs/galeri/request-graphql.png)

### gRPC

![gRPC](docs/galeri/request-grpc.png)

### Pemilih protokol

![Pemilih protokol](docs/galeri/request-protocol-picker.png)

### Pengaturan permintaan

![Pengaturan permintaan](docs/galeri/request-settings.png)

### Socket.IO

![Socket.IO](docs/galeri/request-socketio.png)

### Server-Sent Events

![Server-Sent Events](docs/galeri/request-sse.png)

### WebSocket

![WebSocket](docs/galeri/request-websocket.png)

### Respons JSON

![Respons JSON](docs/galeri/response-viewer-json.png)

### Pencarian dalam respons

![Pencarian dalam respons](docs/galeri/response-viewer-search.png)

### Hasil pemeriksaan respons

![Hasil pemeriksaan respons](docs/galeri/response-viewer-tests.png)

### Skrip sebelum pengiriman

![Skrip sebelum pengiriman](docs/galeri/scripting-pre-request.png)

### Tentang aplikasi

![Tentang aplikasi](docs/galeri/settings-about.png)

### Pengaturan umum

![Pengaturan umum](docs/galeri/settings-general.png)

### Konfigurasi proksi

![Konfigurasi proksi](docs/galeri/settings-proxy.png)

### Pintasan papan ketik

![Pintasan papan ketik](docs/galeri/settings-shortcuts.png)

### Pemilih tema

![Pemilih tema](docs/galeri/settings-theme.png)

### Pembaruan dalam mode pengembangan

![Pembaruan dalam mode pengembangan](docs/galeri/settings-updates-dev.png)

### Daftar koleksi

![Daftar koleksi](docs/galeri/sidebar-collections.png)

### Status respons

![Status respons](docs/galeri/status-bar.png)

### Ringkasan ruang kerja

![Ringkasan ruang kerja](docs/galeri/workspace-overview.png)

### Peralihan ruang kerja

![Peralihan ruang kerja](docs/galeri/workspace-switcher.png)

</details>

## Instalasi dan AI

Unduh arsip Windows x64 dari [GitHub Releases](https://github.com/hairift/Pirlo/releases/latest), ekstrak dan buka **Pirlo.exe**. Sertakan WebView2 di komputer Anda. Paket juga memuat **pirlo-cli.exe**.

Untuk Ptero, buka **Settings → AI → API key → Ptero AI**, masukkan kunci Anda dan tekan **Test**. Pilih model lalu tekan **Save**. Pirlo menyaring katalog ke enam model yang tercantum di [panduan Ptero](docs/PANDUAN.md#ptero-ai). Kunci pribadi tidak disertakan dalam unduhan.

## Pengembangan

Gunakan Node.js 24, Go 1.26.10 dan Wails 2.16.0. Lihat [panduan kompilasi](docs/PANDUAN.md#pengembangan-lokal) dan [peta sumber](docs/PANDUAN.md#peta-sumber). Antarmuka utama memakai Svelte 5 dan TypeScript. Sumber situs Astro berada di [apps/web](apps/web).

## Lisensi

Pirlo dikembangkan oleh [hairift](https://github.com/hairift) dan tersedia dengan [lisensi MIT](LICENSE).
