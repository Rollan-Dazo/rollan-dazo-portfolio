<template>
  <section id="about" class="relative py-24 lg:py-32 overflow-hidden" style="border-top: 1px solid var(--color-border);">
    
    <!-- Subtle background accent -->
    <div class="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none" style="background: radial-gradient(circle, rgba(var(--accent-rgb), 0.06) 0%, transparent 70%);"></div>
    
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        <!-- Section Label - Sticky on scroll -->
        <div class="lg:col-span-4">
          <div class="lg:sticky lg:top-32" data-animate="fade-right">
            <div class="flex items-center gap-4 mb-5">
              <span class="font-mono text-xs font-semibold tracking-wider" style="color: var(--color-accent);">[ 01 ]</span>
              <div class="h-px flex-1 max-w-[80px]" style="background-color: var(--color-border);"></div>
            </div>
            <h2 class="font-display text-4xl lg:text-5xl font-bold leading-tight gradient-text">
              About Me
            </h2>
            <p class="mt-4 text-sm font-mono" style="color: var(--color-text-secondary);">
              Background & Focus Areas
            </p>
          </div>
        </div>

        <!-- Content Column -->
        <div class="lg:col-span-8 space-y-12">
          
          <!-- Intro paragraph with better typography -->
          <div data-animate="fade-up" data-delay="100">
            <p class="text-lg lg:text-xl leading-relaxed about-intro" style="color: var(--color-text-primary);">
              {{ intro }}
            </p>
          </div>

          <!-- Focus Areas with refined card design -->
          <div data-animate="fade-up" data-delay="200">
            <h3 class="text-sm font-mono font-semibold uppercase tracking-wider mb-6" style="color: var(--color-text-secondary);">
              Core Expertise
            </h3>
            <div class="grid md:grid-cols-3 gap-5">
              <div 
                v-for="(area, index) in focusAreas" 
                :key="index"
                class="focus-card glass-effect rounded-xl p-6 hover-lift group cursor-pointer"
                :style="{ animationDelay: `${300 + index * 100}ms` }"
              >
                <div class="w-12 h-12 rounded-lg flex items-center justify-center mb-4 icon-container group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <component :is="area.icon" :size="22" style="color: var(--color-accent);" />
                </div>
                <h4 class="font-semibold text-base mb-2 card-title">
                  {{ area.title }}
                </h4>
                <p class="text-sm leading-relaxed card-description">
                  {{ area.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Additional detail section -->
          <div class="grid md:grid-cols-2 gap-6" data-animate="fade-up" data-delay="400">
            <div class="detail-card">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center detail-icon-bg">
                  <Lightbulb :size="16" style="color: var(--color-accent);" />
                </div>
                <h4 class="font-semibold text-sm detail-title">Current Focus</h4>
              </div>
              <p class="text-sm leading-relaxed detail-text">
                Building full-stack web applications while strengthening quality assurance practices and exploring application security fundamentals.
              </p>
            </div>
            
            <div class="detail-card">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center detail-icon-bg">
                  <Target :size="16" style="color: var(--color-accent);" />
                </div>
                <h4 class="font-semibold text-sm detail-title">Approach</h4>
              </div>
              <p class="text-sm leading-relaxed detail-text">
                Practical problem-solving through systematic testing, attention to detail, and continuous learning of development best practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Code2, Shield, Database, Lightbulb, Target } from 'lucide-vue-next'

defineProps({
  intro: String,
})

const focusAreas = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Building functional web applications using PHP, Laravel, and modern web technologies.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Systematic testing, test automation, and security assessment to improve software reliability.',
  },
  {
    icon: Database,
    title: 'Backend Systems',
    description: 'Developing backend logic and database structures for reliable data management.',
  },
]
</script>

<style scoped>
.about-intro {
  opacity: 0.95;
  transition: opacity 0.3s ease;
}

.about-intro:hover {
  opacity: 1;
}

/* Focus cards */
.focus-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  transition: all 0.3s ease;
}

.focus-card:hover {
  border-color: rgba(var(--accent-rgb), 0.3);
  box-shadow: 0 8px 24px rgba(var(--accent-rgb), 0.1);
}

:root.dark .focus-card:hover {
  box-shadow: 0 8px 24px rgba(var(--accent-rgb), 0.15);
}

.icon-container {
  background-color: rgba(var(--accent-rgb), 0.08);
}

.card-title {
  color: var(--color-text-primary);
}

.card-description {
  color: var(--color-text-secondary);
}

/* Detail cards */
.detail-card {
  padding: 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
  background-color: rgba(var(--surface-rgb), 0.5);
  transition: all 0.3s ease;
}

.detail-card:hover {
  background-color: var(--color-surface);
  transform: translateY(-2px);
}

.detail-icon-bg {
  background-color: rgba(var(--accent-rgb), 0.08);
}

.detail-title {
  color: var(--color-text-primary);
}

.detail-text {
  color: var(--color-text-secondary);
}
</style>
