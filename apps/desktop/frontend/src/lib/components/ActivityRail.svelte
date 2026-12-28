<script lang="ts">
  import wajah from "../assets/pirlo-mark.png";
  import Tampilan from './Tampilan.svelte';

  import IkonNavigasi from './IkonNavigasi.svelte';
  import type { SidebarView } from '../types/models';
  import type { SettingsTab, TopView } from '../stores/ui';

  let {
    gantiTema,
    sidebarView = $bindable<SidebarView>('collections'),
    sidebarHidden = $bindable(false),
    topView,
    mockRunning = false,
    proxyRecording = false,
    cookieCount = 0,
    workspaceBlocked = false,
    openCollectionRunner,
    openMockTab,
    openProxyTab,
    openCookieJar,
    openSettings,
    openAgent,
    agentNew = false,
  }: {
    gantiTema: (mode: 'dark' | 'light') => void;
    sidebarView: SidebarView;
    sidebarHidden: boolean;
    topView: TopView;
    mockRunning?: boolean;
    proxyRecording?: boolean;
    cookieCount?: number;
    workspaceBlocked?: boolean;
    openCollectionRunner: () => void;
    openProxyTab: () => void;
    openMockTab: () => void;
    openCookieJar: () => void;
    openSettings: (tab?: SettingsTab) => void;
    openAgent: () => void;
    agentNew?: boolean;
  } = $props();

  function showSidebarView(view: SidebarView) {
    sidebarView = view;
    sidebarHidden = false;
  }

  let railViewOpen = $derived(topView === 'runner' || topView === 'mock' || topView === 'proxy' || topView === 'cookies');
  let sidebarActive = (view: SidebarView) => !sidebarHidden && sidebarView === view;
</script>

<nav class="activity-rail" aria-label="Pirlo">
  <div class="activity-rail-titlebar titlebar-drag-region"><img src={wajah} alt="" width="32" height="32" /><strong>Pirlo</strong></div>

  <div class="activity-rail-group">
    <button class="activity-rail-btn" class:active={sidebarActive('collections') && !railViewOpen} class:panel-open={sidebarActive('collections') && railViewOpen} type="button" aria-label="Collections" aria-pressed={sidebarActive('collections')} onclick={() => showSidebarView('collections')} disabled={workspaceBlocked}>
      <IkonNavigasi nama="koleksi" /><span class="nama-alat">Collections</span>
    </button>
    <button class="activity-rail-btn" class:active={sidebarActive('environments') && !railViewOpen} class:panel-open={sidebarActive('environments') && railViewOpen} type="button" aria-label="Environments" aria-pressed={sidebarActive('environments')} onclick={() => showSidebarView('environments')} disabled={workspaceBlocked}>
      <IkonNavigasi nama="lingkungan" /><span class="nama-alat">Environments</span>
    </button>
    <button class="activity-rail-btn" class:active={sidebarActive('history') && !railViewOpen} class:panel-open={sidebarActive('history') && railViewOpen} type="button" aria-label="History" aria-pressed={sidebarActive('history')} onclick={() => showSidebarView('history')} disabled={workspaceBlocked}>
      <IkonNavigasi nama="riwayat" /><span class="nama-alat">History</span>
    </button>
    <button class="activity-rail-btn" class:active={sidebarActive('agent') && !railViewOpen} class:panel-open={sidebarActive('agent') && railViewOpen} type="button" aria-label="Agent" aria-pressed={sidebarActive('agent')} onclick={() => { showSidebarView('agent'); openAgent(); }} disabled={workspaceBlocked}>
      <IkonNavigasi nama="asisten" /><span class="nama-alat">Agent</span>
      {#if agentNew}<span class="activity-rail-dot activity-rail-dot-new" aria-hidden="true"></span>{/if}
    </button>
  </div>

  <div class="activity-rail-separator" aria-hidden="true"></div>

  <div class="activity-rail-group">
    <button class="activity-rail-btn" class:active={topView === 'runner'} type="button" aria-label="Collection runner" onclick={() => openCollectionRunner()} disabled={workspaceBlocked}>
      <IkonNavigasi nama="jalankan" /><span class="nama-alat">Runner</span>
    </button>
    <button class="activity-rail-btn" class:active={topView === 'mock'} type="button" aria-label="Mock server" onclick={openMockTab} disabled={workspaceBlocked}>
      <IkonNavigasi nama="tiruan" /><span class="nama-alat">Mock</span>
      {#if mockRunning}<span class="activity-rail-dot" aria-hidden="true"></span>{/if}
    </button>
    <button class="activity-rail-btn" class:active={topView === 'proxy'} type="button" aria-label="Capture proxy" onclick={openProxyTab} disabled={workspaceBlocked}>
      <IkonNavigasi nama="proksi" /><span class="nama-alat">Capture</span>
      {#if proxyRecording}<span class="activity-rail-dot" aria-hidden="true"></span>{/if}
    </button>
  </div>

  <div class="activity-rail-spacer"></div>
  <Tampilan {gantiTema} />

  <div class="activity-rail-group">
    <button class="activity-rail-btn" class:active={topView === 'cookies'} type="button" aria-label="Cookies" onclick={() => openCookieJar()} disabled={workspaceBlocked}>
      <IkonNavigasi nama="kuki" />
      {#if cookieCount > 0}<span class="activity-rail-count" aria-hidden="true">{cookieCount > 99 ? '99+' : cookieCount}</span>{/if}
    </button>
    <button class="activity-rail-btn" type="button" aria-label="Settings" onclick={() => openSettings('general')}>
      <IkonNavigasi nama="pengaturan" />
    </button>
  </div>
</nav>

<style>
  .activity-rail {
    grid-column: 1;
    grid-row: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
    width: var(--rail-w);
    padding: var(--space-2-5) 0;
    position: relative;
    z-index: 47;
    background: var(--surface);
    overflow: hidden;
  }

  .activity-rail::after {
    content: '';
    position: absolute;
    top: var(--rail-divider-top, 0px);
    right: 0;
    bottom: 0;
    width: 1px;
    background: var(--border-subtle);
    pointer-events: none;
  }
  :global(:root[data-platform="darwin"]) .activity-rail {
    --rail-divider-top: 2.8125rem;
  }
  :global(:root[data-platform="darwin"] .shell:not(.sidebar-hidden)) .activity-rail::after {
    display: none;
  }
  :global(:root[data-platform="darwin"]) .activity-rail::before {
    content: '';
    position: absolute;
    top: calc(var(--rail-divider-top) - 1px);
    left: 0;
    right: 0;
    height: 1px;
    background: var(--border);
    pointer-events: none;
  }

  .activity-rail-titlebar {
    flex: 0 0 auto;
    align-self: stretch;
    height: var(--titlebar-h, 0px);
  }
  :global(:root[data-platform="darwin"]) .activity-rail-titlebar {
    height: calc(var(--rail-divider-top) - var(--space-1));
  }

  .activity-rail-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
  }

  .activity-rail-separator {
    width: 1.25rem;
    height: 1px;
    margin: var(--space-1-5) 0;
    background: var(--border-subtle);
  }

  .activity-rail-spacer {
    flex: 1 1 auto;
  }

  .activity-rail-btn {
    position: relative;
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
    border: none;
    border-radius: var(--radius-lg);
    background: transparent;
    color: var(--text-3);
    cursor: pointer;
    transition: box-shadow var(--dur-fast);
  }
  .activity-rail-btn:hover:not(:disabled) {
    box-shadow: inset 0 0 0 1px var(--border);
  }
  .activity-rail-btn.active {
    background: var(--elevated);
    color: var(--text);
  }
  .activity-rail-btn.panel-open {
    color: var(--text-2);
  }
  .activity-rail-btn.active::before {
    content: '';
    position: absolute;
    left: -0.5rem;
    top: 0.5625rem;
    bottom: 0.5625rem;
    width: 0.125rem;
    border-radius: 0 var(--radius-xs) var(--radius-xs) 0;
    background: var(--accent);
  }
  .activity-rail-btn:focus-visible {
    outline: var(--focus-outline);
    outline-offset: 1px;
  }
  .activity-rail-btn:disabled {
    cursor: default;
    opacity: var(--opacity-disabled);
  }

  .activity-rail-dot {
    position: absolute;
    top: 0.4375rem;
    right: 0.4375rem;
    width: 0.4375rem;
    height: 0.4375rem;
    border: 1.5px solid var(--surface);
    border-radius: 50%;
    background: var(--s2xx);
  }

  .activity-rail-dot-new {
    background: var(--accent);
  }

  .activity-rail-count {
    position: absolute;
    top: 0.1875rem;
    right: 1px;
    min-width: 0.9375rem;
    height: 0.9375rem;
    padding: 0 var(--space-1);
    border: 1.5px solid var(--surface);
    border-radius: var(--radius-lg);
    background: var(--accent);
    color: var(--on-accent);
    font-size: var(--text-micro);
    font-weight: var(--weight-semibold);
    line-height: 0.75rem;
    text-align: center;
  }
</style>
