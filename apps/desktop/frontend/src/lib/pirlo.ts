export type Mode = 'dark' | 'light';
export function balik(mode: string | undefined): Mode {
  return mode === 'dark' ? 'light' : 'dark';
}

// Kontur bertingkat membuat cabang dan pulau kecil di sepanjang tepi tinta.
export function kontur(x: number, y: number) {
  const gelombang = (a: number, b: number) => Math.sin(a) * Math.cos(b);
  const u = x + .085 * gelombang(13*y, 8*x) + .035 * gelombang(35*y, 21*x);
  const v = y + .09 * gelombang(15*x, 11*y) + .027 * gelombang(46*x, 29*y);
  return Math.hypot(x,y) + .18 * gelombang(12*u, 9*v) +
    .06 * gelombang(31*v, 28*u) + .02 * gelombang(97*u, 91*v);
}

export function gantiDenganTinta(ubah: () => void) {
  const akar = document.documentElement;
  if (!document.startViewTransition || akar.dataset.tenang === 'true' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ubah();
    return;
  }
  const kanvas = document.createElement('canvas');
  const lebar = kanvas.width = 360;
  const tinggi = kanvas.height = Math.ceil(lebar * innerHeight / innerWidth);
  const kuas = kanvas.getContext('2d');
  if (!kuas) return ubah();
  const bingkai = kuas.createImageData(lebar, tinggi);
  const jarak = Float32Array.from({length: lebar * tinggi}, (_, i) =>
    kontur(1 - i % lebar / lebar, Math.floor(i / lebar) / tinggi));
  let aktif = true;
  const transisi = document.startViewTransition(ubah);
  // Tahan snapshot lama sampai animasi topeng selesai.
  transisi.ready.then(() => {
    const mulai = performance.now();
    const lukis = (waktu: number) => {
      if (!aktif) return;
      const tahap = Math.min(1, (waktu - mulai) / 1050);
      const batas = 2.04 * tahap - .29;
      for (let i = 0; i < jarak.length; i++) {
        bingkai.data[i*4+3] = (batas - jarak[i]) * 24000;
      }
      kuas.putImageData(bingkai, 0, 0);
      akar.style.setProperty('--tinta', 'url(' + kanvas.toDataURL() + ')');
      if (tahap < 1) requestAnimationFrame(lukis);
    }
    lukis(mulai);
  }).catch(() => {});
  void transisi.finished.then(() => { aktif = false; akar.style.removeProperty('--tinta'); });
}

