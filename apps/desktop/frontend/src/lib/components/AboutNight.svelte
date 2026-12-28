<script lang="ts">
  import wajah from '../assets/pirlo-mark.png';

  const gedung = [46, 73, 54, 89, 67, 42, 81, 92, 65, 54, 83, 49, 68, 90, 59, 78];
  const bintang = [[28,31],[70,66],[112,27],[164,47],[221,22],[264,63],[293,32],[402,27],[462,59],[486,34]];
</script>

<div class="about-night" role="img" aria-label="Pirlo, kucing belang di ambang jendela saat senja">
  <svg viewBox="0 0 500 200" aria-hidden="true">
    <defs>
      <linearGradient id="langit-senja" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#29243f" /><stop offset=".55" stop-color="#995462" /><stop offset="1" stop-color="#ffb468" />
      </linearGradient>
      <radialGradient id="cahaya-bulan"><stop stop-color="#fff3b9" stop-opacity=".58"/><stop offset="1" stop-color="#ffc886" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="500" height="200" fill="url(#langit-senja)" />
    <circle cx="366" cy="60" r="92" fill="url(#cahaya-bulan)"/>
    <circle cx="366" cy="60" r="32" fill="#ffdf9a" />
    {#each bintang as titik}
      <path transform="translate({titik[0]} {titik[1]})" d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z" fill="#ffeac4" />
    {/each}
    <path d="M0 104Q46 73 98 105T222 98T357 94T500 81V200H0Z" fill="#85505a"/>
    {#each gedung as tinggi, i}
      <g transform="translate({i*32} {190-tinggi})">
        <path d="M0 0H34V100H0Z" fill={i%2 ? '#4e3445' : '#684050'}/>
        {#each [0,1,2] as baris}
          <path d="M7 {9+baris*14}h5v7H7Z M21 {9+baris*14}h5v7H21Z" fill="#ffc57e" opacity={((i+baris)%3)*.36+.12}/>
        {/each}
      </g>
    {/each}
    <path fill="#2c1d2c" d="M0 153 45 129 92 155 124 142 164 165 348 166 397 132 424 147 468 118 500 135V200H0Z"/>
    <path d="M0 171H500V200H0Z" fill="#45272b"/>
    <path d="M0 171H500" stroke="#ed9a64" stroke-width="6"/>
    <ellipse cx="247" cy="179" rx="113" ry="9" fill="#241520"/>
    <g stroke="#42231c" stroke-width="6" stroke-linejoin="round">
      <path d="M197 176Q147 185 133 142T101 146" fill="none" stroke-width="22" stroke-linecap="round"/>
      <path d="M197 176Q147 185 133 142T101 146" fill="none" stroke="#e98e50" stroke-width="11" stroke-linecap="round"/>
      <path d="M156 166Q176 104 231 118T313 163Q326 187 285 181H176Q148 181 156 166Z" fill="#e88b48"/>
      <path d="M190 128l8 18 5-23M214 120l5 18 8-18" stroke="#9f4d32" fill="#9f4d32"/>
      <path d="M212 178q0-24 33-14t-3 20h-20q-11 0-10-6ZM281 177q0-19 24-16t15 21h-31q-8 0-8-5Z" fill="#ffe3b2"/>
    </g>
  </svg>
  <img class="wajah-pirlo" src={wajah} alt="" />
</div>

<style>
  .about-night { position:relative; width:100%; max-width:26.25rem; aspect-ratio:5/2; margin-bottom:var(--space-4); overflow:hidden; border-radius:18px; }
  svg { display:block; width:100%; }
  .wajah-pirlo { position:absolute; width:23%; left:41%; bottom:16%; transform-origin:50% 80%; transform:rotate(6deg); }
  @media (prefers-reduced-motion:no-preference) {
    .wajah-pirlo { animation:menyapa 4s ease-in-out 2; }
  }
  @keyframes menyapa { 50% { transform:translateY(-3%) rotate(-4deg); } }
</style>
