<template>
  <section id="education" class="py-24 lg:py-32" style="background-color: var(--color-surface);">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        <div class="lg:col-span-4" data-animate="fade-right">
          <div class="lg:sticky lg:top-32">
            <div class="flex items-center gap-4 mb-5">
              <span class="font-mono text-xs font-semibold tracking-wider" style="color: var(--color-accent);">[ 04 ]</span>
              <div class="h-px flex-1 max-w-[80px]" style="background-color: var(--color-border);"></div>
            </div>
            <h2 class="font-display text-4xl lg:text-5xl font-bold leading-tight gradient-text">
              Education
            </h2>
          </div>
        </div>

        <div class="lg:col-span-8" data-animate="fade-up" data-delay="100">
          <div class="border-l-2 pl-8 py-2 timeline-border">
            <div class="space-y-6">
              <div>
                <div class="flex flex-wrap items-center gap-3 mb-4">
                  <span class="font-mono text-xs px-3 py-1.5 rounded-lg education-badge">
                    {{ education.period }} ({{ education.status }})
                  </span>
                </div>
                <h3 class="font-display text-2xl lg:text-3xl font-bold mb-3 education-degree">{{ education.degree }}</h3>
                <div class="flex items-center gap-2 education-institution">
                  <GraduationCap :size="18" style="color: var(--color-accent);" />
                  <span class="font-medium">{{ education.institution }}</span>
                </div>
              </div>

              <p class="leading-relaxed text-base education-description">
                Currently pursuing a comprehensive IT degree with focus on software development, 
                database management, and quality assurance practices. Gaining practical experience 
                through academic projects and real-world application development.
              </p>

              <div class="grid md:grid-cols-2 gap-5 mt-10" data-animate-stagger data-animate="fade-up" data-delay="300">
                <div class="border rounded-xl p-6 education-card">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center icon-bg">
                      <Code2 :size="20" style="color: var(--color-accent);" />
                    </div>
                    <h4 class="font-semibold card-title">Core Focus</h4>
                  </div>
                  <ul class="space-y-2.5 text-sm list-text">
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Software Development</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Database Management</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Systems Analysis</span>
                    </li>
                  </ul>
                </div>

                <div class="border rounded-xl p-6 education-card">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center icon-bg">
                      <BookOpen :size="20" style="color: var(--color-accent);" />
                    </div>
                    <h4 class="font-semibold card-title">Applied Learning</h4>
                  </div>
                  <ul class="space-y-2.5 text-sm list-text">
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Web Application Projects</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Quality Assurance Testing</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background-color: var(--color-accent);"></span>
                      <span>Security Assessment</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { GraduationCap, Code2, BookOpen } from 'lucide-vue-next'

defineProps({
  education: Object,
})
</script>

<style scoped>
.timeline-border {
  border-color: var(--color-accent);
}

.education-badge {
  background-color: rgba(var(--accent-rgb), 0.1);
  color: var(--color-accent);
}

.education-degree {
  color: var(--color-text-primary);
}

.education-institution {
  color: var(--color-text-secondary);
}

.education-description {
  color: var(--color-text-secondary);
}

.education-card {
  background-color: var(--color-background);
  border-color: var(--color-border);
  transition: all 0.3s ease;
}

.education-card:hover {
  transform: translateY(-2px);
  border-color: rgba(var(--accent-rgb), 0.3);
}

.icon-bg {
  background-color: rgba(var(--accent-rgb), 0.1);
}

.card-title {
  color: var(--color-text-primary);
}

.list-text {
  color: var(--color-text-secondary);
}
</style>
