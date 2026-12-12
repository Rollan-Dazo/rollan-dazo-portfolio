<template>
  <section id="projects" class="py-24 lg:py-32 relative" style="border-top: 1px solid var(--color-border);">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="grid lg:grid-cols-12 gap-12 mb-20">
        <div class="lg:col-span-4" data-animate="fade-right">
          <div class="flex items-center gap-4 mb-5">
            <span class="font-mono text-xs font-semibold tracking-wider" style="color: var(--color-accent);">[ 03 ]</span>
            <div class="h-px flex-1 max-w-[80px]" style="background-color: var(--color-border);"></div>
          </div>
          <h2 class="font-display text-4xl lg:text-5xl font-bold leading-tight gradient-text">
            Selected Work
          </h2>
        </div>
        <div class="lg:col-span-8 flex items-end" data-animate="fade-up" data-delay="100">
          <p class="text-lg section-description">
            A collection of web applications, desktop tools, and testing projects demonstrating practical development experience and problem-solving capabilities.
          </p>
        </div>
      </div>

      <!-- Featured Projects -->
      <div class="space-y-32">
        
        <!-- PUPTAS - Primary Featured -->
        <article class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 order-2 lg:order-1" data-animate="scale" data-delay="100">
            <!-- Project Visual -->
            <div class="relative project-visual-primary rounded-2xl p-16 aspect-[4/3] flex items-center justify-center overflow-hidden group">
              <div class="absolute inset-0 opacity-5">
                <div class="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2" style="border-color: var(--color-accent);"></div>
                <div class="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2" style="border-color: var(--color-accent);"></div>
              </div>
              <div class="relative text-center space-y-4 group-hover:scale-105 transition-transform duration-700">
                <div class="font-display text-7xl font-bold project-shortname">
                  {{ projects[0].shortName }}
                </div>
                <div class="font-mono text-xs uppercase tracking-widest opacity-60" style="color: var(--color-accent);">
                  {{ projects[0].type }}
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-6 order-1 lg:order-2" data-animate="fade-left" data-delay="200">
            <div>
              <div class="font-mono text-xs mb-3 flex items-center gap-2" style="color: var(--color-accent);">
                <span>FEATURED</span>
                <div class="w-1 h-1 rounded-full" style="background-color: var(--color-accent);"></div>
                <span>01</span>
              </div>
              <h3 class="font-display text-3xl lg:text-4xl font-bold mb-4 project-title">{{ projects[0].title }}</h3>
            </div>

            <p class="text-base leading-relaxed project-description">
              {{ projects[0].description }}
            </p>

            <!-- Technologies -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in projects[0].technologies"
                :key="tech"
                class="px-3 py-1.5 text-xs font-mono rounded-lg tech-tag"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Contributions -->
            <div class="space-y-3">
              <h4 class="font-semibold text-sm uppercase tracking-wide contributions-heading">Key Contributions</h4>
              <ul class="space-y-2.5">
                <li
                  v-for="(contribution, index) in projects[0].contributions.slice(0, 4)"
                  :key="index"
                  class="flex items-start gap-3 text-sm contribution-item"
                >
                  <div class="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style="background-color: var(--color-accent);"></div>
                  <span>{{ contribution }}</span>
                </li>
              </ul>
            </div>

            <!-- Links -->
            <div class="flex flex-wrap gap-4 pt-2">
              <a
                v-if="projects[0].links.github"
                :href="projects[0].links.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-2.5 border-2 rounded-lg transition-all font-medium text-sm project-btn-outline"
              >
                <Github :size="16" />
                <span>View Code</span>
              </a>
              <a
                v-if="projects[0].links.demo"
                :href="projects[0].links.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all font-medium text-sm project-btn-primary"
              >
                <ExternalLink :size="16" />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        </article>

        <!-- DiskCare - Secondary Featured -->
        <article class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-6" data-animate="fade-right" data-delay="100">
            <div>
              <div class="font-mono text-xs mb-3 flex items-center gap-2" style="color: var(--color-accent);">
                <span>FEATURED</span>
                <div class="w-1 h-1 rounded-full" style="background-color: var(--color-accent);"></div>
                <span>02</span>
              </div>
              <h3 class="font-display text-3xl lg:text-4xl font-bold mb-4 project-title">{{ projects[1].title }}</h3>
            </div>

            <p class="text-base leading-relaxed project-description">
              {{ projects[1].description }}
            </p>

            <!-- Technologies -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in projects[1].technologies"
                :key="tech"
                class="px-3 py-1.5 text-xs font-mono rounded-lg tech-tag"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Features -->
            <div class="space-y-3">
              <h4 class="font-semibold text-sm uppercase tracking-wide contributions-heading">Core Features</h4>
              <ul class="space-y-2.5">
                <li
                  v-for="(feature, index) in projects[1].features"
                  :key="index"
                  class="flex items-start gap-3 text-sm contribution-item"
                >
                  <div class="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style="background-color: var(--color-accent);"></div>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <!-- Links -->
            <div class="flex flex-wrap gap-4 pt-2">
              <a
                v-if="projects[1].links.github"
                :href="projects[1].links.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-2.5 border-2 rounded-lg transition-all font-medium text-sm project-btn-outline"
              >
                <Github :size="16" />
                <span>View Code</span>
              </a>
              <a
                v-if="projects[1].links.demo"
                :href="projects[1].links.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all font-medium text-sm project-btn-primary"
              >
                <Download :size="16" />
                <span>Download</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6" data-animate="scale" data-delay="200">
            <!-- Project Visual -->
            <div class="relative project-visual-secondary rounded-2xl p-16 aspect-[4/3] flex items-center justify-center overflow-hidden group">
              <div class="absolute inset-0 opacity-10">
                <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="0.5" class="project-circle" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="0.5" class="project-circle" />
                  <circle cx="50" cy="50" r="20" stroke="currentColor" stroke-width="0.5" class="project-circle" />
                </svg>
              </div>
              <div class="relative text-center space-y-4 group-hover:scale-105 transition-transform duration-700">
                <div class="font-display text-7xl font-bold project-shortname-alt">
                  {{ projects[1].shortName }}
                </div>
                <div class="font-mono text-xs uppercase tracking-widest opacity-80" style="color: var(--color-accent);">
                  {{ projects[1].type }}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Other Projects Grid -->
      <div class="mt-32">
        <h3 class="font-display text-2xl font-bold mb-10 more-projects-title" data-animate="fade-up" data-delay="100">Additional Projects</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-animate-stagger data-animate="fade-up" data-delay="200">
          <article
            v-for="(project, index) in projects.slice(2)"
            :key="project.id"
            class="project-card border rounded-xl p-6 transition-all group"
          >
            <div class="space-y-4">
              <div class="flex items-start justify-between">
                <div class="font-mono text-xs" style="color: var(--color-accent);">0{{ index + 3 }}</div>
                <Folder :size="22" class="transition-colors folder-icon" />
              </div>

              <div>
                <h4 class="font-display text-xl font-bold mb-2 card-project-title">{{ project.title }}</h4>
                <p class="text-sm mb-4 card-project-description leading-relaxed">{{ project.description }}</p>
              </div>

              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.technologies.slice(0, 2)"
                  :key="tech"
                  class="px-2.5 py-1 text-xs font-mono rounded small-tech-tag"
                >
                  {{ tech }}
                </span>
              </div>

              <div class="flex items-center gap-4 pt-2">
                <a
                  v-if="project.links.github"
                  :href="project.links.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-colors project-link"
                  aria-label="View GitHub repository"
                >
                  <Github :size="18" />
                </a>
                <a
                  v-if="project.links.demo"
                  :href="project.links.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-colors project-link"
                  aria-label="View live demo"
                >
                  <ExternalLink :size="18" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Github, ExternalLink, Folder, Download } from 'lucide-vue-next'

defineProps({
  projects: Array,
})
</script>

<style scoped>
.section-description {
  color: var(--color-text-secondary);
  opacity: 0.9;
}

/* Featured project visuals */
.project-visual-primary {
  background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.08) 0%, rgba(var(--accent-rgb), 0.03) 100%);
  border: 1px solid var(--color-border);
}

.project-visual-secondary {
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-text-secondary));
  border: 1px solid var(--color-border);
}

.project-shortname {
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
}

.project-shortname-alt {
  color: var(--color-background);
  letter-spacing: -0.02em;
}

.project-circle {
  color: var(--color-background);
}

/* Typography */
.project-title {
  color: var(--color-text-primary);
}

.project-description {
  color: var(--color-text-primary);
  opacity: 0.9;
}

.tech-tag {
  background-color: rgba(var(--accent-rgb), 0.08);
  color: var(--color-accent);
  font-weight: 500;
  transition: all 0.3s ease;
}

.tech-tag:hover {
  background-color: rgba(var(--accent-rgb), 0.15);
  transform: translateY(-2px);
}

.contributions-heading {
  color: var(--color-text-secondary);
  font-size: 0.75rem;
}

.contribution-item {
  color: var(--color-text-primary);
  opacity: 0.9;
}

/* Buttons */
.project-btn-outline {
  border-color: var(--color-border);
  color: var(--color-text-primary);
  background-color: transparent;
}

.project-btn-outline:hover {
  border-color: var(--color-text-primary);
  background-color: rgba(var(--surface-rgb), 0.5);
  transform: translateY(-2px);
}

.project-btn-primary {
  background-color: var(--color-accent);
  color: var(--color-background);
}

.project-btn-primary:hover {
  background-color: var(--color-accent-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(var(--accent-rgb), 0.25);
}

/* Grid cards */
.project-card {
  border-color: var(--color-border);
  background-color: var(--color-surface);
}

.project-card:hover {
  border-color: rgba(var(--accent-rgb), 0.4);
  box-shadow: 0 8px 24px rgba(var(--accent-rgb), 0.08);
  transform: translateY(-4px);
}

:root.dark .project-card:hover {
  box-shadow: 0 8px 24px rgba(var(--accent-rgb), 0.12);
}

.folder-icon {
  color: var(--color-border);
}

.project-card:hover .folder-icon {
  color: var(--color-accent);
}

.card-project-title {
  color: var(--color-text-primary);
}

.card-project-description {
  color: var(--color-text-secondary);
}

.small-tech-tag {
  background-color: rgba(var(--accent-rgb), 0.06);
  color: var(--color-text-secondary);
}

.project-link {
  color: var(--color-text-secondary);
}

.project-link:hover {
  color: var(--color-accent);
}

.more-projects-title {
  color: var(--color-text-primary);
}
</style>
