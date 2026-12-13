<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden hero-section">
    
    <!-- Animated particles background -->
    <canvas ref="particlesCanvas" class="absolute inset-0 pointer-events-none"></canvas>
    
    <!-- Gradient mesh background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="gradient-mesh"></div>
      <!-- Simple glowing gradients -->
      <div class="absolute top-0 left-0 w-full h-1/3 glow-gradient-top"></div>
      <div class="absolute bottom-0 right-0 w-full h-1/2 glow-gradient-bottom"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32 relative z-10 w-full">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        <!-- Main Content -->
        <div class="lg:col-span-7 space-y-10">
          
          <!-- Index with animated line -->
          <div class="flex items-center gap-4 hero-label">
            <span class="font-mono text-xs font-semibold tracking-[0.3em] glitch-text" style="color: var(--color-accent);" data-text="SOFTWARE DEVELOPER">SOFTWARE DEVELOPER</span>
            <div class="h-px flex-1 max-w-[140px] hero-line"></div>
          </div>

          <!-- Headline with split text animation -->
          <div class="space-y-6 hero-headline">
            <h1 class="font-display text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              <span class="block hero-name-split">
                <span v-for="(char, i) in name.split(' ')[0]" :key="'fn'+i" class="inline-block hero-char" :style="{animationDelay: `${i * 0.03}s`}">{{ char }}</span>
                <span class="inline-block">&nbsp;</span>
                <span v-for="(char, i) in name.split(' ')[1]" :key="'mn'+i" class="inline-block hero-char" :style="{animationDelay: `${(name.split(' ')[0].length + i) * 0.03}s`}">{{ char }}</span>
              </span>
              <span class="block hero-name-split" style="animation-delay: 0.3s">
                <span v-for="(char, i) in name.split(' ')[2]" :key="'ln'+i" class="inline-block hero-char" :style="{animationDelay: `${0.3 + i * 0.03}s`}">{{ char }}</span>
              </span>
            </h1>
            
            <!-- Animated tagline -->
            <div class="relative overflow-hidden">
              <p class="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed max-w-3xl hero-tagline">
                <span class="typing-text">{{ tagline }}</span>
              </p>
            </div>
          </div>

          <!-- Metadata with icons -->
          <div class="flex flex-wrap items-center gap-6 text-sm font-mono hero-meta">
            <div class="flex items-center gap-2 group meta-item">
              <div class="meta-icon-wrapper">
                <MapPin :size="16" />
              </div>
              <span>{{ location }}</span>
            </div>
            <div class="flex items-center gap-2 group meta-item">
              <div class="meta-icon-wrapper">
                <BookOpen :size="16" />
              </div>
              <span>BSIT Student</span>
            </div>
            <div class="flex items-center gap-2 meta-item">
              <div class="status-pulse"></div>
              <span class="status-text">Available for opportunities</span>
            </div>
          </div>

          <!-- CTA with magnetic effect -->
          <div class="flex flex-wrap gap-4 pt-4 hero-cta">
            <a
              href="#projects"
              class="magnetic-btn group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-medium text-base transition-all duration-500 cta-primary relative overflow-hidden"
            >
              <span class="relative z-10">View Projects</span>
              <ArrowRight :size="20" class="relative z-10 transition-transform duration-300 group-hover:translate-x-2" />
              <span class="btn-shine"></span>
            </a>
            <a
              href="#contact"
              class="magnetic-btn group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-medium text-base border-2 transition-all duration-500 cta-outline relative overflow-hidden"
            >
              <span class="relative z-10">Get in Touch</span>
              <Mail :size="20" class="relative z-10" />
            </a>
          </div>
        </div>

        <!-- Visual Identity with 3D card -->
        <div class="lg:col-span-5 hero-visual">
          <div class="relative perspective-1000">
            
            <!-- 3D Rotating Card with Photo -->
            <div class="monogram-card-3d" ref="card3d">
              <div class="monogram-card rounded-2xl p-0 aspect-square flex items-center justify-center overflow-hidden group relative">
                
                <!-- Photo background - always visible -->
                <div class="absolute inset-0 photo-container">
                  <img src="/rollan-photo-v2.png" alt="Rollan Dazo" class="w-full h-full object-cover" />
                  <div class="photo-overlay"></div>
                </div>
              </div>
            </div>

            <!-- Stats with counter animation -->
            <div class="mt-8 grid grid-cols-3 gap-5 hero-stats">
              <div class="stat-card glass-effect rounded-xl p-6 text-center hover-lift cursor-pointer group relative overflow-hidden">
                <div class="stat-shine"></div>
                <div class="font-display text-4xl font-bold stat-number relative z-10" style="color: var(--color-accent);" data-count="5">0</div>
                <div class="text-xs font-medium mt-2 stat-label relative z-10">Projects</div>
              </div>
              <div class="stat-card glass-effect rounded-xl p-6 text-center hover-lift cursor-pointer group relative overflow-hidden">
                <div class="stat-shine"></div>
                <div class="font-display text-4xl font-bold stat-number relative z-10" style="color: var(--color-accent);" data-count="20">0</div>
                <div class="text-xs font-medium mt-2 stat-label relative z-10">Technologies</div>
              </div>
              <div class="stat-card glass-effect rounded-xl p-6 text-center hover-lift cursor-pointer group relative overflow-hidden">
                <div class="stat-shine"></div>
                <div class="font-display text-4xl font-bold stat-number relative z-10" style="color: var(--color-accent);">QA</div>
                <div class="text-xs font-medium mt-2 stat-label relative z-10">Expert</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator with mouse animation -->
      <div class="absolute bottom-12 left-1/2 -translate-x-1/2 scroll-indicator-wrapper">
        <a href="#about" class="flex flex-col items-center gap-3 group scroll-indicator">
          <span class="text-xs font-mono uppercase tracking-wider">Scroll to explore</span>
          <div class="scroll-mouse">
            <div class="scroll-wheel"></div>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { MapPin, BookOpen, ArrowRight, Mail } from 'lucide-vue-next'

defineProps({
  name: String,
  initials: String,
  location: String,
  tagline: String,
})

const particlesCanvas = ref(null)
const card3d = ref(null)
let animationFrame = null

onMounted(() => {
  // Initialize particles
  initParticles()
  
  // Animate counters
  animateCounters()
  
  // 3D card tilt effect
  init3DCard()
  
  // Magnetic button effect
  initMagneticButtons()
})

onUnmounted(() => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
})

function initParticles() {
  if (!particlesCanvas.value) return
  
  const canvas = particlesCanvas.value
  const ctx = canvas.getContext('2d')
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  const particles = []
  const particleCount = 50
  
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1
    })
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Get accent color
    const isDark = document.documentElement.classList.contains('dark')
    const accentColor = isDark ? '105, 185, 139' : '35, 122, 87'
    
    particles.forEach(particle => {
      particle.x += particle.vx
      particle.y += particle.vy
      
      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1
      
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${accentColor}, 0.3)`
      ctx.fill()
    })
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 150) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(${accentColor}, ${0.1 * (1 - distance / 150)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    }
    
    animationFrame = requestAnimationFrame(animate)
  }
  
  animate()
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  })
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]')
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count)
    let current = 0
    const increment = target / 60
    const duration = 2000
    const stepTime = duration / 60
    
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        counter.textContent = target + '+'
        clearInterval(timer)
      } else {
        counter.textContent = Math.floor(current)
      }
    }, stepTime)
  })
}

function init3DCard() {
  if (!card3d.value) return
  
  const card = card3d.value
  
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  })
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
  })
}

function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn')
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    })
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)'
    })
  })
}
</script>

<style scoped>
/* Photo container - always visible */
.photo-container {
  opacity: 1;
}

.photo-container img {
  filter: grayscale(0%) contrast(1.05);
  transition: filter 0.4s ease, transform 0.4s ease;
}

.monogram-card:hover .photo-container img {
  filter: grayscale(0%) contrast(1.1);
  transform: scale(1.05);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.25), rgba(var(--accent-rgb), 0.1));
  mix-blend-mode: multiply;
  transition: opacity 0.4s ease;
}

:root.dark .photo-overlay {
  background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.2), rgba(var(--accent-rgb), 0.1));
  mix-blend-mode: overlay;
}

.monogram-card:hover .photo-overlay {
  opacity: 0.7;
}

/* Clean glowing gradients */
.glow-gradient-top {
  background: radial-gradient(ellipse at top left, rgba(var(--accent-rgb), 0.15), transparent 50%);
  filter: blur(60px);
}

.glow-gradient-bottom {
  background: radial-gradient(ellipse at bottom right, rgba(var(--accent-rgb), 0.12), transparent 60%);
  filter: blur(80px);
}

:root.dark .glow-gradient-top {
  background: radial-gradient(ellipse at top left, rgba(105, 185, 139, 0.2), transparent 50%);
}

:root.dark .glow-gradient-bottom {
  background: radial-gradient(ellipse at bottom right, rgba(105, 185, 139, 0.15), transparent 60%);
}

/* Hero animations */
.hero-label {
  animation: slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.hero-line {
  background: linear-gradient(90deg, var(--color-accent), transparent);
  transform: scaleX(0);
  transform-origin: left;
  animation: expandLine 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
}

.hero-headline {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
  opacity: 0;
}

.hero-char {
  animation: charAppear 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(20px);
}

.hero-meta {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
  opacity: 0;
}

.hero-cta {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards;
  opacity: 0;
}

.hero-visual {
  animation: scaleIn 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
  opacity: 0;
}

.hero-stats {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
  opacity: 0;
}

.scroll-indicator-wrapper {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s forwards;
  opacity: 0;
}

/* Keyframes */
@keyframes slideInRight {
  to { opacity: 1; transform: translateX(0); }
  from { opacity: 0; transform: translateX(-30px); }
}

@keyframes expandLine {
  to { transform: scaleX(1); }
}

@keyframes fadeInUp {
  to { opacity: 1; transform: translateY(0); }
  from { opacity: 0; transform: translateY(30px); }
}

@keyframes charAppear {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scaleIn {
  to { opacity: 1; transform: scale(1); }
  from { opacity: 0; transform: scale(0.9); }
}

/* Gradient mesh */
.gradient-mesh {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 50% at 50% 50%, transparent 40%, var(--color-background) 100%),
              repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(var(--accent-rgb), 0.03) 2px, rgba(var(--accent-rgb), 0.03) 4px),
              repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(var(--accent-rgb), 0.03) 2px, rgba(var(--accent-rgb), 0.03) 4px);
  background-size: 100% 100%, 60px 60px, 60px 60px;
}

/* Glitch text */
.glitch-text {
  position: relative;
  animation: glitch 5s infinite;
}

@keyframes glitch {
  0%, 90%, 100% { transform: translate(0); }
  91% { transform: translate(-2px, 2px); }
  92% { transform: translate(2px, -2px); }
  93% { transform: translate(0); }
}

/* Monogram card */
.monogram-card {
  background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-background) 100%);
  border: 1px solid var(--color-border);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

:root.dark .monogram-card {
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.monogram-card-3d {
  transition: transform 0.1s ease-out;
  transform-style: preserve-3d;
}

/* Metadata */
.meta-item {
  color: var(--color-text-secondary);
  transition: all 0.3s ease;
}

.meta-item:hover {
  color: var(--color-accent);
  transform: translateY(-2px);
}

.meta-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
}

/* Status pulse */
.status-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #22c55e;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  50% {
    opacity: 0.5;
    box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
  }
}

.status-text {
  color: #22c55e;
}

:root.dark .status-text {
  color: #4ade80;
}

/* CTA Buttons */
.cta-primary {
  background-color: var(--color-accent);
  color: var(--color-background);
  box-shadow: 0 4px 20px rgba(var(--accent-rgb), 0.3);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.cta-primary:hover {
  background-color: var(--color-accent-hover);
  box-shadow: 0 8px 30px rgba(var(--accent-rgb), 0.5);
  transform: translateY(-2px);
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s;
}

.cta-primary:hover .btn-shine {
  left: 100%;
}

.cta-outline {
  border-color: var(--color-border);
  color: var(--color-text-primary);
  background-color: transparent;
}

.cta-outline:hover {
  border-color: var(--color-accent);
  background-color: rgba(var(--accent-rgb), 0.05);
  transform: translateY(-2px);
}

/* Stat cards */
.stat-card {
  position: relative;
  transition: all 0.3s ease;
}

.stat-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(var(--accent-rgb), 0.1), transparent);
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 0.3s;
}

.stat-card:hover .stat-shine {
  opacity: 1;
  animation: shine 1.5s infinite;
}

@keyframes shine {
  from { transform: rotate(45deg) translateY(-100%); }
  to { transform: rotate(45deg) translateY(100%); }
}

.stat-label {
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Scroll indicator */
.scroll-indicator {
  color: var(--color-text-secondary);
  transition: all 0.3s ease;
}

.scroll-indicator:hover {
  color: var(--color-accent);
}

.scroll-mouse {
  width: 24px;
  height: 40px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  position: relative;
}

.scroll-wheel {
  width: 3px;
  height: 8px;
  background-color: var(--color-accent);
  border-radius: 2px;
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollWheel 1.5s ease-in-out infinite;
}

@keyframes scrollWheel {
  0% { top: 8px; opacity: 1; }
  100% { top: 24px; opacity: 0; }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .hero-label,
  .hero-headline,
  .hero-meta,
  .hero-cta,
  .hero-visual,
  .hero-stats,
  .scroll-indicator-wrapper {
    animation: none;
    opacity: 1;
  }
  
  .hero-char {
    animation: none;
    opacity: 1;
    transform: none;
  }
  
  .status-pulse,
  .scroll-wheel {
    animation: none;
  }
  
  .glow-gradient-top,
  .glow-gradient-bottom {
    filter: none;
  }
}
</style>
