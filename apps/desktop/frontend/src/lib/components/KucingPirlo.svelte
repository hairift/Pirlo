<script lang="ts">


  let {
    mode = 'perched',
    envelope = false,
    branch = false,
    size = '3rem',
    tone = 'brand',
  }: {
    mode?: 'perched' | 'flying' | 'still';
    envelope?: boolean;
    branch?: boolean;
    size?: string;
    tone?: 'brand' | 'current';
  } = $props();

  import ikon from '../assets/pirlo-mark.png';
</script>
<img src={ikon} alt="" style:width={size} style:height={size} class="pirlo-cat pirlo-cat-{mode} pirlo-cat-tone-{tone}" class:envelope class:branch />
<style>.pirlo-cat{object-fit:contain}.pirlo-cat-flying{animation:melompat .9s ease-in-out infinite alternate}@keyframes melompat{to{transform:translateY(-12%) rotate(6deg)}}@media(prefers-reduced-motion:reduce){.pirlo-cat{animation:none}}</style>