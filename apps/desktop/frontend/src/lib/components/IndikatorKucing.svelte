<script lang="ts">
  import KucingPirlo from './KucingPirlo.svelte';

  let { size = '1.125rem', label = '', tone = 'brand' }: { size?: string; label?: string; tone?: 'brand' | 'current' } = $props();
</script>

{#if label}
  <span class="cat-spinner" role="status" aria-label={label}><KucingPirlo mode="flying" {tone} {size} /></span>
{:else}
  <span class="cat-spinner" aria-hidden="true"><KucingPirlo mode="flying" {tone} {size} /></span>
{/if}

<style>
  .cat-spinner {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    line-height: 0;
    vertical-align: middle;
  }
</style>
