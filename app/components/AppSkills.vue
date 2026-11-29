
<script setup lang="ts">
interface SkillItem {
  name: string
  icon?: string
  svgIcon?: string
  symbol?: string
}

interface SkillCategory {
  title: string
  description: string
  technologies: SkillItem[]
}

const { t } = usePortfolioSettings()

const categories = computed(() => t.value.skills.categories as SkillCategory[])
</script>

<template>
  <section id="skills" class="skills-section">
    <div class="skills-container">
      <div class="skills-heading">
        <p class="section-eyebrow">{{ t.skills.eyebrow }}</p>

        <h2 class="section-title">
          {{ t.skills.title }}
        </h2>

        <p class="skills-intro">
          {{ t.skills.subtitle }}
        </p>
      </div>

      <div class="mt-4 flex flex-col">
        <article
          v-for="category in categories"
          :key="category.title"
          v-reveal
          class="grid gap-5 border-t border-(--color-border) py-8 last:border-b md:grid-cols-[260px_1fr] md:gap-12"
        >
          <div>
            <h3 class="mb-2 text-lg font-bold text-(--color-heading)">
              {{ category.title }}
            </h3>
            <p class="max-w-65 text-[13px] leading-relaxed text-(--color-muted)">
              {{ category.description }}
            </p>
          </div>

          <div class="row g-2 content-start">
            <div
              v-for="technology in category.technologies"
              :key="technology.name"
              class="col-6 col-sm-4 col-xl-3"
            >
              <div
                class="group flex h-full items-center gap-3 rounded-xl border border-(--color-border) bg-(--color-surface-card) px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--color-primary) hover:bg-(--color-surface-light)"
              >
              <div class="flex size-7 shrink-0 items-center justify-center text-[28px] leading-none transition-transform duration-200 group-hover:scale-110">
                <i
                  v-if="technology.icon"
                  :class="technology.icon"
                  :aria-label="technology.name"
                  role="img"
                ></i>
                <svg
                  v-else-if="technology.svgIcon === 'chatgpt'"
                  class="skill-svg skill-svg--chatgpt"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-label="ChatGPT"
                  role="img"
                >
                  <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4 14.04A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.68Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
                </svg>

                <svg
                  v-else-if="technology.svgIcon === 'claude'"
                  class="skill-svg skill-svg--claude"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-label="Claude"
                  role="img"
                >
                  <path d="M12 2l1.9 6.6 5.4-4.2-2.7 6.3 6.7 1.3-6.7 1.3 2.7 6.3-5.4-4.2L12 22l-1.9-6.6-5.4 4.2 2.7-6.3L.7 12l6.7-1.3-2.7-6.3 5.4 4.2L12 2z" />
                </svg>

                <svg
                  v-else-if="technology.svgIcon === 'gemini'"
                  class="skill-svg"
                  viewBox="0 0 24 24"
                  aria-label="Gemini"
                  role="img"
                >
                  <defs>
                    <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" class="skill-svg--gemini-start" />
                      <stop offset="50%" class="skill-svg--gemini-mid" />
                      <stop offset="100%" class="skill-svg--gemini-end" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#geminiGrad)" d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
                </svg>

                <svg
                  v-else-if="technology.svgIcon === 'deepseek'"
                  class="skill-svg skill-svg--deepseek"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-label="DeepSeek"
                  role="img"
                >
                  <path d="M12.2 4.2c-4.5 0-8.2 3.1-8.8 7.3-.2 1.2.1 2.5.7 3.6.7 1.3 1.9 2.3 3.4 2.9 1.6.6 3.6.9 5.6.5 2.5-.5 4.7-2 6-4.1.6-1 1-2.2 1.1-3.4.1-.7-.4-1.3-1.1-1.3-.5 0-.9.3-1.1.7-.4.8-.9 1.5-1.6 2-1 .7-2.2 1-3.5.9-1.1-.1-2.1-.6-2.7-1.4-.4-.5-.5-1.2-.3-1.8.3-.9 1.2-1.5 2.2-1.5.7 0 1.4.3 1.8.8.4.4 1.1.4 1.5 0 .4-.4.4-1.1 0-1.5-.9-.9-2.1-1.4-3.4-1.4-.5 0-1 .1-1.5.2.9-1 2.2-1.6 3.7-1.6 1.2 0 2.3.4 3.2 1.1.5.4 1.2.3 1.5-.2.4-.5.3-1.2-.2-1.5-1.4-1-3-1.5-4.8-1.5Z" />
                  <circle cx="15.2" cy="10.2" r="1.1" fill="#ffffff" />
                </svg>

                <svg
                  v-else-if="technology.svgIcon === 'netbeans'"
                  class="skill-svg"
                  viewBox="0 0 24 24"
                  aria-label="NetBeans"
                  role="img"
                >
                  <polygon class="skill-svg--nb-top" points="12,2 21,7 12,12 3,7" />
                  <polygon class="skill-svg--nb-left" points="3,7 12,12 12,22 3,17" />
                  <polygon class="skill-svg--nb-right" points="21,7 12,12 12,22 21,17" />
                  <polygon class="skill-svg--nb-center" points="12,6 17,9 12,12 7,9" />
                </svg>

                <span
                  v-else
                  class="grid size-7 place-items-center rounded-lg border border-(--color-border) text-[10px] font-extrabold text-(--color-secondary)"
                >
                  {{ technology.symbol }}
                </span>
              </div>

              <h4 class="m-0 font-(family-name:--font-primary) text-sm font-semibold leading-tight tracking-normal text-(--color-heading)">
                {{ technology.name }}
              </h4>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>