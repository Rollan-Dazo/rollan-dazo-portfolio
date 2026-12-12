<template>
  <footer class="py-12 border-t" style="background-color: var(--color-surface); border-color: var(--color-border);">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-8 items-center">
        
        <!-- Left: Brand -->
        <div class="space-y-4">
          <div class="font-mono text-sm font-semibold tracking-tight footer-brand">
            <span style="color: var(--color-accent);">[</span>{{ initials }}<span style="color: var(--color-accent);">]</span>
          </div>
          <p class="text-sm max-w-md footer-description">
            {{ name }} – Building reliable software and improving systems through code and testing.
          </p>
        </div>

        <!-- Right: Links & Credits -->
        <div class="md:text-right space-y-4">
          <div class="flex md:justify-end items-center gap-6">
            <a
              v-if="github"
              :href="github"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors footer-link"
              aria-label="GitHub"
            >
              <Github :size="20" />
            </a>
            <a
              v-if="linkedin"
              :href="linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors footer-link"
              aria-label="LinkedIn"
            >
              <Linkedin :size="20" />
            </a>
            <a
              :href="`mailto:${email}`"
              class="transition-colors footer-link"
              aria-label="Email"
            >
              <Mail :size="20" />
            </a>
          </div>
          <p class="text-xs font-mono footer-copyright">
            {{ currentYear }} © {{ name }}. Built with Vue & Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { Github, Linkedin, Mail } from 'lucide-vue-next'

defineProps({
  name: String,
  initials: String,
  email: String,
  github: String,
  linkedin: String,
})

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer-brand {
  color: var(--color-text-primary);
}

.footer-description {
  color: var(--color-text-secondary);
}

.footer-link {
  color: var(--color-text-secondary);
}

.footer-link:hover {
  color: var(--color-accent);
}

.footer-copyright {
  color: var(--color-text-secondary);
  opacity: 0.7;
}
</style>
