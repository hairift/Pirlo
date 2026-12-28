<script lang="ts">
  import { balik, gantiDenganTinta, type Mode } from '../pirlo';
  let { gantiTema }: { gantiTema: (mode: Mode) => void } = $props();
  const akar = document.documentElement;
  let panel: HTMLDialogElement;
  function baca(nama: string) {
    try { return localStorage.getItem('pirlo.' + nama) === 'true'; }
    catch { return false; }
  }
  let warna = $state(baca('warna'));
  let kontras = $state(baca('kontras'));
  let tenang = $state(baca('tenang'));
  $effect(() => {
    for (const [nama, nilai] of Object.entries({warna, kontras, tenang})) {
      akar.dataset[nama] = String(nilai);
      try { localStorage.setItem('pirlo.' + nama, String(nilai)); } catch {}
    }
  });
  function alihkan() {
    const tujuan = balik(akar.dataset.theme);
    gantiDenganTinta(() => gantiTema(tujuan));
  }
</script>
<button type="button" class="activity-rail-btn" aria-label="Ganti tema" title="Ganti tema terang atau gelap" onclick={alihkan}>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18z"/></svg>
</button>
<button type="button" class="activity-rail-btn" aria-label="Aksesibilitas" title="Aksesibilitas" onclick={() => panel.showModal()}>
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M3 8q9 3 18 0M12 10v4m-5 7 5-7 5 7"/></svg>
</button>
<dialog bind:this={panel} aria-labelledby="judul-akses">
  <h2 id="judul-akses">Aksesibilitas</h2>
  <p>Pilihan ini tersimpan di perangkat Anda.</p>
  <label><input type="checkbox" bind:checked={warna}/>Palet biru dan jingga untuk buta warna</label>
  <label><input type="checkbox" bind:checked={kontras}/>Kontras tinggi</label>
  <label><input type="checkbox" bind:checked={tenang}/>Kurangi gerakan dan matikan efek tinta</label>
  <form method="dialog"><button class="btn btn-primary">Selesai</button></form>
</dialog>
<style>
  dialog{margin:auto;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:18px;padding:26px;width:min(92vw,390px);text-align:left}
  dialog::backdrop{background:#20120d88}
  h2{font-size:1.35rem}p{color:var(--text-2);margin:6px 0 16px}
  label{display:flex;gap:12px;align-items:center;padding:14px 0;border-top:1px solid var(--border);font-size:.9rem;cursor:pointer}
  input{accent-color:var(--accent);width:17px;height:17px}
  form{margin-top:16px;text-align:right}
</style>
