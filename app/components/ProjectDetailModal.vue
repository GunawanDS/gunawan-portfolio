<script setup lang="ts">
import { useProjectModal } from '~/composables/useProjectModal'
import { usePortfolioSettings } from '~/composables/usePortfolioSettings'

const { activeProject, isOpen, closeProject } = useProjectModal()
const { t } = usePortfolioSettings()

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeProject()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="isOpen && activeProject"
        class="project-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="activeProject.title"
        @click.self="closeProject"
      >
        <div class="project-modal-container">
          <div class="project-modal-header">
            <div class="modal-title-area">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="modal-badge">{{ activeProject.category }}</span>
                <span class="modal-status-pill">{{ activeProject.status }}</span>
              </div>
              <h2>{{ activeProject.title }}</h2>
            </div>

            <button
              type="button"
              class="modal-close-btn"
              :aria-label="t.projects.labels.closeModal"
              @click="closeProject"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="project-modal-body">
            <div class="detail-section detail-overview-card">
              <div class="detail-role-pill">
                <span class="detail-role-label">{{ t.projects.labels.role }}</span>
                <span class="detail-role-divider" />
                <span class="detail-role-value">{{ activeProject.role }}</span>
              </div>
              <p class="detail-lead">{{ activeProject.shortDescription }}</p>
            </div>

            <div class="row g-3">
              <div class="col-12 col-md-6">
                <div class="detail-box h-full">
                  <div class="detail-box-header">
                    <span class="detail-svg-badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 16v-4M12 8h.01" />
                      </svg>
                    </span>
                    <h3>{{ t.projects.labels.context }}</h3>
                  </div>
                  <p>{{ activeProject.context }}</p>
                </div>
              </div>

              <div class="col-12 col-md-6">
                <div class="detail-box h-full">
                  <div class="detail-box-header">
                    <span class="detail-svg-badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </span>
                    <h3>{{ t.projects.labels.challenge }}</h3>
                  </div>
                  <p>{{ activeProject.challenge }}</p>
                </div>
              </div>
            </div>

            <div class="detail-section detail-approach-card">
              <div class="detail-box-header">
                <span class="detail-svg-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                </span>
                <h3>{{ t.projects.labels.approach }}</h3>
              </div>
              <p>{{ activeProject.approach }}</p>
            </div>

            <div
              v-if="activeProject.architecture"
              class="detail-section detail-arch-wrapper"
            >
              <div class="detail-section-title">
                <span class="detail-svg-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </span>
                <h3>{{ t.projects.labels.systemArchitecture }}</h3>
              </div>

              <div v-if="activeProject.id === 'simrs'" class="arch-flow-diagram">
                <div class="arch-client-row">
                  <div class="arch-node arch-web">
                    <span class="arch-node-badge">Client &amp; Internal Users</span>
                    <h4>SIMRS Web Modules</h4>
                    <p>Billing · Farmasi · Gudang · Rekam Medis (RME) · Keuangan</p>
                  </div>
                  <div class="arch-node arch-mobile">
                    <span class="arch-node-badge">External Services</span>
                    <h4>Vendor &amp; Government</h4>
                    <p>Bridging Voucher Vendor · SATUSEHAT Kemenkes · BPJS</p>
                  </div>
                </div>

                <div class="arch-connector-down">
                  <span class="arch-arrow-line" />
                  <span class="arch-connector-label">HTTP / REST / JSON Bridging &amp; Internal Requests</span>
                  <span class="arch-arrow-line" />
                </div>

                <div class="arch-backend-row">
                  <div class="arch-node arch-backend">
                    <span class="arch-node-badge">Backend &amp; Business Logic</span>
                    <h4>PHP Native / Laravel</h4>
                    <p>Voucher Bridging · SATUSEHAT Data Mapping · Modular Hospital Logic</p>
                  </div>
                </div>

                <div class="arch-connector-down">
                  <span class="arch-arrow-line" />
                  <span class="arch-connector-label">Transactional SQL Queries</span>
                  <span class="arch-arrow-line" />
                </div>

                <div class="arch-db-row">
                  <div class="arch-node arch-database">
                    <span class="arch-node-badge">Database &amp; Auditing</span>
                    <h4>PostgreSQL</h4>
                    <p>Clinical Data · Electronic Medical Records · Voucher Logs</p>
                  </div>
                </div>
              </div>

              <div v-else class="arch-flow-diagram">
                <div class="arch-client-row">
                  <div class="arch-node arch-mobile">
                    <span class="arch-node-badge">Mobile Client</span>
                    <h4>React Native</h4>
                    <p>Mobile Application</p>
                  </div>
                  <div class="arch-node arch-web">
                    <span class="arch-node-badge">Web Client</span>
                    <h4>Next.js</h4>
                    <p>Web CMS Portal</p>
                  </div>
                </div>

                <div class="arch-connector-down">
                  <span class="arch-arrow-line" />
                  <span class="arch-connector-label">REST API (JSON over HTTP)</span>
                  <span class="arch-arrow-line" />
                </div>

                <div class="arch-backend-row">
                  <div class="arch-node arch-backend">
                    <span class="arch-node-badge">Backend Service</span>
                    <h4>Node.js + Express.js</h4>
                    <p>API Routing · Business Logic · Data Validation</p>
                  </div>
                </div>

                <div class="arch-connector-down">
                  <span class="arch-arrow-line" />
                  <span class="arch-connector-label">Database Transactions</span>
                  <span class="arch-arrow-line" />
                </div>

                <div class="arch-db-row">
                  <div class="arch-node arch-database">
                    <span class="arch-node-badge">Persistence</span>
                    <h4>Database Storage</h4>
                    <p>Persistent Application &amp; Content Data</p>
                  </div>
                </div>
              </div>

              <div class="row g-3 mt-1">
                <div
                  v-for="layer in activeProject.architecture.layers"
                  :key="layer.title"
                  class="col-12 col-md-6"
                >
                  <div class="arch-layer-card h-full">
                    <div class="arch-layer-head">
                      <h4>{{ layer.title }}</h4>
                      <span v-if="layer.tech" class="arch-layer-tech">{{ layer.tech }}</span>
                    </div>
                    <ul class="arch-layer-list">
                      <li v-for="(resp, rIndex) in layer.responsibilities" :key="rIndex">
                        {{ resp }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div
              v-if="activeProject.dataFlow && activeProject.dataFlow.length > 0"
              class="detail-section"
            >
              <div class="detail-section-title">
                <span class="detail-svg-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="16 3 21 3 21 8" />
                    <line x1="4" y1="20" x2="21" y2="3" />
                    <polyline points="21 16 21 21 16 21" />
                    <line x1="15" y1="15" x2="21" y2="21" />
                    <line x1="4" y1="4" x2="9" y2="9" />
                  </svg>
                </span>
                <h3>{{ t.projects.labels.dataFlow }}</h3>
              </div>

              <div class="row g-3">
                <div
                  v-for="flow in activeProject.dataFlow"
                  :key="flow.flowTitle"
                  class="col-12 col-md-6"
                >
                  <div class="dataflow-card h-full">
                    <h4>{{ flow.flowTitle }}</h4>
                    <ol class="dataflow-steps">
                      <li v-for="(step, sIndex) in flow.steps" :key="sIndex">
                        {{ step }}
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <div class="detail-section-title">
                <span class="detail-svg-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                <h3>{{ t.projects.labels.contribution }}</h3>
              </div>

              <div class="contributions-grid">
                <div
                  v-if="activeProject.mobileDetails && activeProject.mobileDetails.length > 0"
                  class="contribution-column"
                >
                  <div class="col-header mobile-accent">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                    <h4>{{ t.projects.labels.mobileContribution }}</h4>
                  </div>
                  <ul class="col-list">
                    <li v-for="(item, idx) in activeProject.mobileDetails" :key="idx">
                      {{ item }}
                    </li>
                  </ul>
                </div>

                <div
                  v-if="activeProject.backendDetails && activeProject.backendDetails.length > 0"
                  class="contribution-column"
                >
                  <div class="col-header backend-accent">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                      <line x1="6" y1="6" x2="6.01" y2="6" />
                      <line x1="6" y1="18" x2="6.01" y2="18" />
                    </svg>
                    <h4>{{ t.projects.labels.backendContribution }}</h4>
                  </div>
                  <ul class="col-list">
                    <li v-for="(item, idx) in activeProject.backendDetails" :key="idx">
                      {{ item }}
                    </li>
                  </ul>
                </div>

                <div
                  v-if="activeProject.frontendDetails && activeProject.frontendDetails.length > 0"
                  class="contribution-column"
                >
                  <div class="col-header frontend-accent">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                    <h4>{{ t.projects.labels.frontendContribution }}</h4>
                  </div>
                  <ul class="col-list">
                    <li v-for="(item, idx) in activeProject.frontendDetails" :key="idx">
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>

              <div
                v-if="!activeProject.backendDetails && !activeProject.mobileDetails"
                class="general-contribution-box"
              >
                <ul class="col-list">
                  <li v-for="(item, idx) in activeProject.contribution" :key="idx">
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="detail-section">
              <div class="detail-section-title">
                <span class="detail-svg-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                <h3>{{ t.projects.labels.techStack }}</h3>
              </div>

              <div class="tech-tag-collection">
                <span
                  v-for="tech in activeProject.technologies"
                  :key="tech"
                  class="modal-tech-tag"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>

          <div class="project-modal-footer">
            <button
              type="button"
              class="modal-dismiss-btn"
              @click="closeProject"
            >
              {{ t.projects.labels.closeModal }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
