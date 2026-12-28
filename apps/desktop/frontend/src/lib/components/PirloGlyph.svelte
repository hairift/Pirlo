<script lang="ts">


  let { size = '0.75rem' }: { size?: string } = $props();
  import ikon from '../assets/pirlo-mark.png';
</script>
<img src={ikon} alt="" style:width={size} style:height={size} class="pirlo-glyph" />