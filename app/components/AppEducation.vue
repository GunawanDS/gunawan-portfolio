<script setup lang="ts">
const { t } = usePortfolioSettings()

const education = computed(() => t.value.education.items)
</script>

<template>
  <section id="education" class="education-section">
    <div class="education-container">
      <div class="education-heading">
        <p class="section-eyebrow">{{ t.education.eyebrow }}</p>
        <h2 class="section-title">
          {{ t.education.title }}
        </h2>
      </div>

      <div class="row g-4">
        <div
          v-for="item in education"
          :key="item.institution"
          class="col-12 col-md-6"
        >
        <article
          v-reveal class="education-card h-full rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-7"
        >
          <div class="education-marker">
            <span></span>
          </div>

          <div class="education-content">
            <h3>{{ item.institution }}</h3>
            <h4>{{ item.degree }}</h4>
            <p>{{ item.description }}</p>

            <span
              v-if="item.achievement"
              class="education-achievement"
            >
              {{ item.achievement }}
            </span>
          </div>
        </article>
        </div>
      </div>
    </div>
  </section>
</template>
