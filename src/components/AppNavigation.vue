<template>
  <nav class="fixed top-0 left-0 right-0 z-50 glass-effect" style="border-bottom: 1px solid var(--color-border);">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- Logo -->
        <a 
          href="#home" 
          class="font-mono text-sm font-semibold tracking-tight group transition-all duration-300 nav-logo"
        >
          <span class="inline-block transition-all duration-300 group-hover:scale-110" style="color: var(--color-accent);">[</span>
          <span class="inline-block group-hover:tracking-wider transition-all duration-300">RD</span>
          <span class="inline-block transition-all duration-300 group-hover:scale-110" style="color: var(--color-accent);">]</span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="item.href"
            class="text-sm font-medium relative group transition-colors duration-300 nav-link"
          >
            {{ item.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style="background-color: var(--color-accent);"></span>
          </a>
          
          <!-- Theme Toggle -->
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-lg transition-all duration-300 hover:scale-110 theme-toggle"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <Sun v-if="isDark" :size="20" class="animate-fade-in" style="color: var(--color-accent);" />
            <Moon v-else :size="20" class="animate-fade-in" style="color: var(--color-text-primary);" />
          </button>
        </div>

        <!-- Mobile Menu -->
        <div class="md:hidden flex items-center gap-2">
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-lg transition-all duration-300 theme-toggle"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <Sun v-if="isDark" :size="20" style="color: var(--color-accent);" />
            <Moon v-else :size="20" style="color: var(--color-text-primary);" />
          </button>
          
          <button
            @click="toggleMenu"
            class="p-2 rounded-lg transition-all duration-300 theme-toggle"
            :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="isMenuOpen"
          >
            <Menu v-if="!isMenuOpen" :size="24" style="color: var(--color-text-primary);" />
            <X v-else :size="24" class="rotate-90" style="color: var(--color-text-primary);" />
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 max-h-0"
        enter-to-class="opacity-100 max-h-96"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 max-h-96"
        leave-to-class="opacity-0 max-h-0"
      >
        <div v-if="isMenuOpen" class="md:hidden pb-6 overflow-hidden">
          <div class="flex flex-col gap-4 pt-4" style="border-top: 1px solid var(--color-border);">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="item.href"
              @click="closeMenu"
              class="text-base font-medium transition-all duration-300 hover:translate-x-2 nav-link"
            >
              {{ item.label }}
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { Menu, X, Sun, Moon } from 'lucide-vue-next'
import { useDarkMode } from '../composables/useDarkMode'

const isMenuOpen = ref(false)
const { isDark, toggle: toggleDarkMode } = useDarkMode()

const navItems = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.nav-logo {
  color: var(--color-text-primary);
}

.nav-link {
  color: var(--color-text-primary);
}

.nav-link:hover {
  color: var(--color-accent);
}

.theme-toggle:hover {
  background-color: var(--color-border);
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
