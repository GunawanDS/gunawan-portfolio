
<script setup lang="ts">
const { t } = usePortfolioSettings()
const { setSection } = useNavigationState()

const services = computed(() => t.value?.hero?.services ?? [])
</script>

<template>
  <section id="home" class="hero-section">
    <div class="container">
      <div class="row g-4 g-lg-5 align-items-center">
      <div class="hero-content col-12 col-lg-7">
        <div class="hero-status inline-flex items-center gap-2.5 rounded-full border border-(--color-border) bg-(--color-surface-card) px-3.5 py-1.5 text-xs font-semibold text-(--color-text)">
          <span class="status-indicator"></span>
          <span>{{ t?.hero?.status }}</span>
        </div>
        <p class="hero-greeting">
          {{ t?.hero?.greeting }}
        </p>

        <h1 class="hero-title">
          Gunawan Dzakwan Sholeh
        </h1>
        <h2 class="hero-subtitle">
          {{ t?.hero?.headline }}
          <span>{{ t?.hero?.headlineHighlight }}</span>
        </h2>
        <p class="hero-description">
          {{ t?.hero?.description }}
        </p>
        <div class="hero-actions">
          <button
            type="button"
            class="hero-button hero-button-primary"
            @click="setSection('projects')"
          >
            <span>{{ t?.hero?.viewProjects }}</span>
            <svg class="btn-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </button>

          <button
            type="button"
            class="hero-button hero-button-secondary"
            @click="setSection('contact')"
          >
            {{ t?.hero?.contactMe }}
          </button>

          <a
            href="/documents/Gunawan-Dzakwan-Sholeh-CV.pdf"
            class="hero-button hero-button-ghost"
            download="Gunawan-Dzakwan-Sholeh-CV.pdf"
          >
            <svg class="btn-icon btn-icon-download" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{{ t?.hero?.downloadCV }}</span>
          </a>
        </div>

      </div>
      <div class="col-12 col-lg-5">
      <aside
        class="hero-panel rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-6"
        :aria-label="t?.hero?.overview"
      >
        <div class="hero-panel-header flex items-center justify-between border-b border-(--color-border) pb-4">
          <span class="text-xs font-bold tracking-widest uppercase text-(--color-secondary)">{{ t?.hero?.overview }}</span>

          <span
            class="hero-panel-icon text-(--color-secondary)"
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
        <div class="hero-panel-content divide-y divide-(--color-border)">
          <div
            v-for="(service, index) in services"
            :key="index"
            class="hero-focus flex items-start gap-3.5 py-4"
          >
            <span class="mt-2 size-2 shrink-0 rounded-full bg-(--color-secondary)" aria-hidden="true"></span>

            <div class="hero-focus-content">
              <h3 class="text-sm font-bold text-(--color-heading)">{{ service.title }}</h3>
              <p class="mt-1 text-xs leading-relaxed text-(--color-muted)">{{ service.description }}</p>
            </div>
          </div>
        </div>
        <div class="hero-panel-footer flex items-center justify-between border-t border-(--color-border) pt-4 text-xs text-(--color-muted)">
          <span>{{ t?.hero?.location }}</span>
          <span class="font-semibold text-(--color-secondary)">{{ t?.hero?.specialty }}</span>
        </div>

      </aside>
      </div>

      </div>
    </div>
  </section>
</template>
