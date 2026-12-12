<template>
  <section id="skills" class="py-24 lg:py-32 relative overflow-hidden" style="background-color: var(--color-surface);">
    
    <!-- Subtle background -->
    <div class="absolute inset-0 opacity-20 pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl" style="background: radial-gradient(circle, rgba(var(--accent-rgb), 0.1) 0%, transparent 70%);"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        <!-- Section Label -->
        <div class="lg:col-span-4" data-animate="fade-right">
          <div class="lg:sticky lg:top-32">
            <div class="flex items-center gap-4 mb-5">
              <span class="font-mono text-xs font-semibold tracking-wider" style="color: var(--color-accent);">[ 02 ]</span>
              <div class="h-px flex-1 max-w-[80px]" style="background-color: var(--color-border);"></div>
            </div>
            <h2 class="font-display text-4xl lg:text-5xl font-bold leading-tight gradient-text">
              Technical Skills
            </h2>
            <p class="mt-4 text-sm font-mono" style="color: var(--color-text-secondary);">
              Languages, Tools & Frameworks
            </p>
          </div>
        </div>

        <!-- Skills Grid -->
        <div class="lg:col-span-8">
          <div class="space-y-10">
            
            <!-- Programming Languages -->
            <div data-animate="clip-reveal" data-delay="100">
              <div class="flex items-center gap-3 mb-5">
                <Terminal :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Programming Languages</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.languages"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Frameworks -->
            <div data-animate="clip-reveal" data-delay="200">
              <div class="flex items-center gap-3 mb-5">
                <Package :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Frameworks & Libraries</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.frameworks"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Databases -->
            <div data-animate="clip-reveal" data-delay="300">
              <div class="flex items-center gap-3 mb-5">
                <Database :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Databases</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.databases"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Testing & QA -->
            <div data-animate="clip-reveal" data-delay="400">
              <div class="flex items-center gap-3 mb-5">
                <Shield :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Testing & QA</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.testing"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Security -->
            <div data-animate="clip-reveal" data-delay="500">
              <div class="flex items-center gap-3 mb-5">
                <Lock :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Security</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.security"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Tools -->
            <div data-animate="clip-reveal" data-delay="600">
              <div class="flex items-center gap-3 mb-5">
                <Wrench :size="20" style="color: var(--color-accent);" />
                <h3 class="font-semibold text-sm uppercase tracking-wide skill-heading">Tools & Environment</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="skill in skills.tools"
                  :key="skill"
                  class="px-4 py-2.5 glass-effect rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer group skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Terminal, Package, Database, Shield, Lock, Wrench } from 'lucide-vue-next'

defineProps({
  skills: Object,
})
</script>

<style scoped>
.skill-heading {
  color: var(--color-text-primary);
}

.skill-tag {
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}

.skill-tag:hover {
  border-color: rgba(var(--accent-rgb), 0.5);
  background-color: rgba(var(--accent-rgb), 0.05);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(var(--accent-rgb), 0.1);
}

:root.dark .skill-tag:hover {
  box-shadow: 0 4px 12px rgba(var(--accent-rgb), 0.15);
}
</style>
