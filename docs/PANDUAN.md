# Panduan Pirlo

Pirlo adalah klien API desktop berbasis Go, Wails 2, Svelte 5 dan TypeScript. Koleksi bisa disimpan di komputer atau di folder Git. Tidak perlu membuat akun Pirlo.

## Mulai di Windows

1. Unduh **Pirlo-windows-x64.zip** dari [rilis](https://github.com/hairift/Pirlo/releases/latest). Ekstrak semua berkas ke satu folder. Jalankan `Pirlo.exe`. Aplikasi memakai Microsoft Edge WebView2.
2. Pilih **Coba contoh** untuk membuka permintaan tanpa langsung mengirimnya. Periksa metode, URL dan header. **Send** mengirim permintaan ke alamat tujuan.
3. Untuk mencoba API sendiri, tempel URL atau cURL di halaman awal dan tekan Enter. Periksa status HTTP, waktu, ukuran respons, isi dan hasil tes di panel bawah.
4. Buat koleksi lewat **Collections**. Beri nama sesuai layanan. Simpan permintaan dengan nama seperti *Daftar produk*. Buka riwayat melalui **History** untuk membandingkan percobaan.
5. Untuk memakai perintah terminal, jalankan `./pirlo-cli.exe version` dan `./pirlo-cli.exe run --help`. Paket portabel ini belum ditandatangani secara digital.

## Koleksi dan lingkungan

Gunakan **Import a collection** atau seret berkas Postman, Insomnia, Bruno, OpenAPI, AsyncAPI, WSDL, HAR atau HTTP. Tinjau skrip dan alamat dari berkas impor sebelum menjalankan koleksi. Saat memindahkan koleksi, buat salinan cadangan sebelum mengimpor. Pirlo memakai nama berkas dan direktori konfigurasi sendiri.

Di **Environments**, buat lingkungan `Lokal` dan variabel `baseUrl` bernilai `http://127.0.0.1:8080`. Jika server menyediakan rute produk, pakai `{{baseUrl}}/produk` sebagai URL. Ganti lingkungan untuk memindahkan tujuan tanpa menyunting setiap permintaan. Tandai token sebagai rahasia. Gunakan referensi pengelola rahasia bila bekerja bersama tim.

## Memilih jenis permintaan

| Kebutuhan | Pilihan dan cara memeriksa hasil |
| --- | --- |
| HTTP, GraphQL, SOAP | Pilih metode, isi parameter, autentikasi dan badan. Periksa status serta isi JSON atau XML. |
| gRPC | Muat definisi layanan atau gunakan refleksi bila tersedia, lalu pilih metode dan kirim pesan. |
| WebSocket, Socket.IO, SSE | Sambungkan ke URL layanan. Periksa urutan pesan atau peristiwa dan putuskan saat selesai. |
| Kafka, MQTT, NATS, RabbitMQ | Atur broker dan kredensial. Gunakan topik atau antrean pengujian untuk mengirim dan membaca pesan. |
| MCP | Hubungkan ke server, periksa daftar alat dan tinjau argumen sebelum menjalankan alat. |
| AI | Pilih koneksi dan model, tinjau isi pesan lalu kirim. Ketersediaan gambar dan alat mengikuti model. |

## Ptero AI

Buka **Settings → AI**, tambahkan koneksi **API key**, lalu pilih **Ptero AI**. Masukkan kunci pribadi dan tekan **Test**. Pilih model dari hasil uji, tekan **Save**, lalu pilih koneksi tersebut dalam permintaan AI. Kirim pesan pendek untuk memastikan kuota tersedia. Koneksi disimpan dalam pengaturan lokal melalui mekanisme enkripsi aplikasi. Berkas rilis tidak menyertakan token.

Pirlo memanggil `https://ptero.pro/wp-json/mlp/v1/models` dan `/chat/completions` pada basis yang sama. Daftar yang tampil merupakan irisan katalog penyedia dan enam ID berikut. Kuota dan harga dapat berubah di sisi Ptero.

| Model | ID |
| --- | --- |
| GPT-6 Luna | `gpt-6-luna:voyageage` |
| GPT-6.1 Terra | `gpt-6.1-terra:voyageage` |
| SenseNova 6.8 Flash Lite | `sensenova-6.8-flash-lite:sensenova` |
| Nemotron 3.5 Super VL | `nemotron-3.5-super-vl:nvidia` |
| Agnes 3.0 Flash | `agnes-3.0-flash:agnes` |
| Agnes 2.5 Flash | `agnes-2.5-flash:agnes` |

Jika uji gagal, periksa kunci, kuota, jaringan dan model. Respons 401 atau 403 berarti layanan menolak akses. Untuk 429, tunggu sampai batas pemakaian pulih. Jangan kirim token, data pelanggan atau isi lingkungan privat ke model. Obrolan dengan penyedia eksternal mengirim isi pesan ke penyedia tersebut.

## Ruang kerja

Di bilah atas, buka **Collections**, **Environments**, **History** atau **Agent** untuk berpindah isi panel kiri. **Runner**, **Mock** dan **Capture** membuka alat pengujian. Gunakan tombol di bilah status untuk menyembunyikan panel kiri saat membutuhkan ruang tambahan.

Masukkan URL di bawah judul permintaan. Di layar lebar, baca respons di sebelah kanan sambil mengubah isi permintaan di sebelah kiri. Geser pembatas atau fokuskan pembatas dengan Tab lalu gunakan tombol panah. Pilihan posisi respons di bilah status tetap tersimpan. Saat ruang terlalu sempit, respons otomatis berpindah ke bawah.

Jika tab editor tidak muat, klik nama bagian aktif untuk membuka daftar lengkap. Pintasan di sebelahnya mengikuti protokol yang dipilih.

## Tampilan dan aksesibilitas

- Tombol lingkaran setengah gelap di kanan atas beralih antara terang dan gelap. Di **Settings**, pilih tema sistem atau varian lain.
- Ikon orang membuka **Aksesibilitas**. Aktifkan palet biru dan jingga agar status berhasil dan gagal mudah dibedakan. Nama metode dan kode HTTP tetap terlihat.
- Aktifkan **Kontras tinggi** untuk memperjelas teks dan batas panel. **Kurangi gerakan** meniadakan transisi tinta. Pengaturan pengurangan gerakan sistem juga mematikan tinta.
- Gunakan Tab dan Shift+Tab untuk berpindah, Spasi untuk mencentang dan Escape untuk menutup dialog. Lihat **Settings → Shortcuts** untuk pintasan lain.

## Pengujian dan kerja tim

Gunakan **Scripts** untuk menyiapkan data dan memeriksa respons. Jalankan koleksi melalui **Collection runner**, pilih lingkungan, lalu buka laporan untuk melihat pemeriksaan yang gagal. **Mock server** menyajikan contoh lokal. **Capture proxy** merekam lalu lintas yang diarahkan ke Pirlo. Gunakan hanya pada sistem yang Anda kelola dan hentikan perekaman setelah selesai.

Untuk pengujian beban, pasang k6 dan gunakan `pirlo-cli.exe load --help`. Periksa spesifikasi melalui `openapi check`, buat dokumentasi statis melalui `docs build` dan mulai server alat melalui `mcp`. Tambahkan `--help` pada tiap subperintah untuk melihat argumen. [Referensi teknis bawaan](../apps/web/src/content/docs/docs/) mencakup format YAML, skrip, sertifikat, sinkronisasi Git dan rahasia. Sebagian referensi masih berbahasa Inggris.

## Pengembangan lokal

Gunakan Node.js 24, npm, Go 1.26.10 dan Wails 2.16.0. Mulai di akar repositori.

```powershell
npm ci
npm run frontend:check
npm run frontend:build
Set-Location apps/desktop
go test ./internal/api -run TestPteroGratis
wails dev
```

Untuk membangun aplikasi native, jalankan `wails build` dari `apps/desktop`. Untuk menguji antarmuka dengan Chromium, jalankan `npx playwright install chromium` lalu `npx playwright test e2e/pirlo.spec.ts --project=chromium` dari `apps/desktop/frontend`. Tes browser memakai simulasi layanan desktop agar data pengujian terpisah dari koleksi Anda.

## Peta sumber

| Lokasi | Tanggung jawab |
| --- | --- |
| [main.go](../apps/desktop/main.go) | Titik masuk desktop dan pengalihan perintah terminal |
| [internal/api](../apps/desktop/internal/api/) | Eksekusi permintaan, persistensi, impor, agen dan layanan lokal |
| [ptero.go](../apps/desktop/internal/api/ptero.go) | Penyaringan katalog dan penyimpanan koneksi Ptero |
| [Tampilan.svelte](../apps/desktop/frontend/src/lib/components/Tampilan.svelte) | Kontrol tampilan dan preferensi aksesibilitas |
| [pirlo.ts](../apps/desktop/frontend/src/lib/pirlo.ts) | Perhitungan kontur dan pergantian tema |
| [pirlo.css](../apps/desktop/frontend/src/styles/pirlo.css) | Warna, kontras dan gaya ruang kerja |
| [apps/web](../apps/web/) | Sumber situs Astro dan referensi teknis |
