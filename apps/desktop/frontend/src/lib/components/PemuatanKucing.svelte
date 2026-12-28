<script lang="ts">
  import type { Snippet } from 'svelte';
  import KucingPirlo from './KucingPirlo.svelte';

  let {
    label = 'Loading',
    envelope = false,
    size = envelope ? '3.25rem' : '2.75rem',
    className = '',
    children,
  }: {
    label?: string;
    envelope?: boolean;
    size?: string;
    className?: string;
    children?: Snippet;
  } = $props();
</script>

<div class="cat-loader {className}" role="status" aria-label={label}>
  <span class="cat-loader-cat"><KucingPirlo mode="flying" {envelope} {size} /></span>
  {@render children?.()}
</div>

<style>
  .cat-loader {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-2-5);
    color: var(--text-3);
    align-items: center;
    justify-content: center;
    min-height: 0;
    padding: var(--space-6) var(--space-4);
  }
  .cat-loader-cat {
    opacity: 0;
    animation: cat-loader-in var(--dur-base) ease-out 0.3s forwards;
  }
  @keyframes cat-loader-in {
    from { opacity: 0; transform: translateY(0.375rem); }
    to { opacity: 1; transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .cat-loader-cat {
      opacity: 1;
      animation: none;
    }
  }
</style>
