<template>
  <div id="app" class="min-h-screen">
    <!-- Particle trail cursor -->
    <canvas ref="cursorCanvas" class="cursor-canvas"></canvas>
    
    <AppNavigation />
    
    <main>
      <HeroSection
        :name="personalInfo.name"
        :initials="personalInfo.initials"
        :location="personalInfo.location"
        :tagline="personalInfo.tagline"
      />
      
      <AboutSection :intro="personalInfo.intro" />
      
      <SkillsSection :skills="skills" />
      
      <ProjectsSection :projects="projects" />
      
      <EducationSection :education="education" />
      
      <ContactSection
        :email="personalInfo.email"
        :phone="personalInfo.phone"
        :linkedin="personalInfo.linkedin"
        :location="personalInfo.location"
      />
    </main>

    <AppFooter
      :name="personalInfo.name"
      :initials="personalInfo.initials"
      :email="personalInfo.email"
      :github="personalInfo.github"
      :linkedin="personalInfo.linkedin"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import AppNavigation from './components/AppNavigation.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import EducationSection from './components/EducationSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import { useScrollAnimation } from './composables/useScrollAnimation'

import { personalInfo, education, skills, projects } from './data/portfolio.js'

const { initObserver } = useScrollAnimation()
const cursorCanvas = ref(null)

onMounted(async () => {
  // Wait for DOM to be fully ready
  await nextTick()
  
  // Initialize particle cursor
  initParticleCursor()
  
  // Initialize scroll animations
  setTimeout(() => {
    initObserver()
  }, 100)
  
  // FAILSAFE: Show all content after 2 seconds if animations don't trigger
  setTimeout(() => {
    document.querySelectorAll('[data-animate]').forEach(el => {
      if (!el.classList.contains('animate-in')) {
        el.classList.add('animate-in')
        el.style.opacity = '1'
        el.style.transform = 'none'
      }
    })
  }, 2000)
})

function initParticleCursor() {
  if (!cursorCanvas.value) return
  
  // Check if user prefers reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }
  
  const canvas = cursorCanvas.value
  const ctx = canvas.getContext('2d')
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  let mouseX = window.innerWidth / 2
  let mouseY = window.innerHeight / 2
  let currentX = mouseX
  let currentY = mouseY
  
  // Get theme-based color
  const getGlowColor = () => {
    const isDark = document.documentElement.classList.contains('dark')
    // Green in dark mode, white in light mode
    return isDark ? '105, 185, 139' : '255, 255, 255'
  }
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })
  
  function animate() {
    // Clear canvas completely
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Smooth follow - glow lags slightly behind cursor
    currentX += (mouseX - currentX) * 0.15
    currentY += (mouseY - currentY) * 0.15
    
    const color = getGlowColor()
    
    // Draw large soft glow
    const gradient = ctx.createRadialGradient(currentX, currentY, 0, currentX, currentY, 60)
    gradient.addColorStop(0, `rgba(${color}, 0.4)`)
    gradient.addColorStop(0.3, `rgba(${color}, 0.2)`)
    gradient.addColorStop(0.6, `rgba(${color}, 0.08)`)
    gradient.addColorStop(1, `rgba(${color}, 0)`)
    
    ctx.fillStyle = gradient
    ctx.fillRect(currentX - 60, currentY - 60, 120, 120)
    
    requestAnimationFrame(animate)
  }
  
  animate()
  
  // Handle window resize
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  })
  
  // Update glow colors when theme changes
  const observer = new MutationObserver(() => {
    // Colors will update on next frame automatically
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
}
</script>

<style>
/* Particle cursor canvas */
.cursor-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}

/* Keep default cursor visible */
* {
  cursor: default;
}

a, button, [role="button"], input, textarea, select {
  cursor: pointer;
}

/* Ensure smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Show content by default, hide only for animation */
[data-animate] {
  opacity: 1;
}

/* Only hide elements below the fold that will animate */
[data-animate]:not(.animate-in):not(#home *) {
  opacity: 0;
}

/* Hero section should always be visible */
#home [data-animate] {
  opacity: 1 !important;
}

/* Animated state */
[data-animate].animate-in {
  opacity: 1 !important;
}
</style>
