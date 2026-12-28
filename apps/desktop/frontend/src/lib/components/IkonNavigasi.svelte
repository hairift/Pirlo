<script lang="ts">
  const bentuk = {
    koleksi: 'M3 7V5q0-2 2-2h5l3 3h6q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7Zm0 2h18M7 13h6m-6 3h4',
    lingkungan: 'M9 3h6M10 3v6L4 18q-1 3 2 3h12q3 0 2-3l-6-9V3M7 14q3-2 5 0t5 0M11 17h.2',
    riwayat: 'M3 4v5h5M3 9a9 9 0 1 1 0 6M12 7v5l4 2',
    asisten: 'M3 11V4l5 3q4-2 8 0l5-3v7q2 10-9 10T3 11ZM8 11l-2 2 2 1m8-3 2 2-2 1m-5 2h2',
    jalankan: 'M8 4q0-2 2-1l11 8q1 1 0 2l-11 8q-2 1-2-1ZM2 8h2m-3 4h3m-2 4h2',
    tiruan: 'M3 8l9-5 9 5v9l-9 5-9-5V8Zm0 0 9 5 9-5m-9 5v9M8 5l9 5',
    proksi: 'M3 8h17l-4-4m5 12H4l4 4M4 6v4m16 4v4',
    kuki: 'M5 4h14v4H5ZM7 8l-2 3v7q0 3 3 3h8q3 0 3-3v-7l-2-3m-8 5h.4m5 3h.4M10 18h.4',
    pengaturan: 'M3 7h3m6 0h9M3 17h9m6 0h3M6 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0m6 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  };
  let { nama }: { nama: keyof typeof bentuk } = $props();
</script>

<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={bentuk[nama]} />
</svg>
