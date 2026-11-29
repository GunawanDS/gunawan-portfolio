<script setup lang="ts">
const isVisible = ref(true)
const isClosing = ref(false)
const progress = ref(0)

onMounted(() => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
    isVisible.value = false
    return
  }

  document.body.style.overflow = 'hidden'

  const duration = 900
  const start = performance.now()

  const step = (now: number) => {
    const elapsed = now - start
    const ratio = Math.min(1, elapsed / duration)
    const eased = 1 - Math.pow(1 - ratio, 3)
    progress.value = Math.round(eased * 100)

    if (ratio < 1) {
      requestAnimationFrame(step)
    } else {
      isClosing.value = true
      window.setTimeout(() => {
        isVisible.value = false
        document.body.style.overflow = ''
      }, 420)
    }
  }

  requestAnimationFrame(step)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div
    v-if="isVisible"
    class="preloader-backdrop"
    :class="{ 'is-closing': isClosing }"
    aria-hidden="true"
  >
    <div class="preloader-card">
      <div class="preloader-logo-wrap">
        <svg class="preloader-spinner-ring" viewBox="0 0 68 68" width="68" height="68">
          <circle
            class="preloader-spinner-track"
            cx="34"
            cy="34"
            r="31"
            fill="none"
            stroke-width="1.5"
          />
          <circle
            class="preloader-spinner-arc"
            cx="34"
            cy="34"
            r="31"
            fill="none"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="56 140"
          />
        </svg>

        <div class="preloader-monogram">
          <svg viewBox="0 0 36 36" width="26" height="26">
            <path
              d="M25.5 13A9.5 9.5 0 1 0 27 19H19"
              fill="none"
              stroke="currentColor"
              stroke-width="3.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="27" cy="10.5" r="2.1" class="preloader-monogram-dot" />
          </svg>
        </div>
      </div>

      <div class="preloader-copy">
        <p class="preloader-author">Gunawan Dzakwan Sholeh</p>
        <p class="preloader-sub">Fullstack Developer &amp; System Analyst</p>
      </div>

      <div class="preloader-progress-track">
        <div
          class="preloader-progress-bar"
          :style="{ transform: `scaleX(${progress / 100})` }"
        />
      </div>
    </div>
  </div>
</template>
