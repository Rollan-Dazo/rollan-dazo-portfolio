<template>
  <section id="contact" class="py-24 lg:py-32" style="border-top: 1px solid var(--color-border);">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        <div class="lg:col-span-4" data-animate="fade-right">
          <div class="lg:sticky lg:top-32">
            <div class="flex items-center gap-4 mb-5">
              <span class="font-mono text-xs font-semibold tracking-wider" style="color: var(--color-accent);">[ 05 ]</span>
              <div class="h-px flex-1 max-w-[80px]" style="background-color: var(--color-border);"></div>
            </div>
            <h2 class="font-display text-4xl lg:text-5xl font-bold leading-tight gradient-text">
              Get in Touch
            </h2>
          </div>
        </div>

        <div class="lg:col-span-8" data-animate="fade-up" data-delay="100">
          <div class="max-w-2xl space-y-10">
            <p class="text-xl leading-relaxed contact-intro">
              Currently seeking opportunities in software development, backend engineering, 
              and quality assurance. Open to discussing projects, collaborations, or full-time positions.
            </p>

            <div class="grid md:grid-cols-2 gap-5" data-animate-stagger data-animate="fade-up" data-delay="200">
              <a
                :href="`mailto:${email}`"
                class="border-2 rounded-xl p-6 transition-all group contact-card"
              >
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-lg flex items-center justify-center transition-colors contact-icon">
                    <Mail :size="20" style="color: var(--color-background);" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h3 class="font-semibold mb-1 contact-title">Email</h3>
                    <p class="text-sm break-all contact-subtitle">{{ email }}</p>
                  </div>
                </div>
              </a>

              <a
                v-if="phone"
                :href="`tel:${phone}`"
                class="border-2 rounded-xl p-6 transition-all group contact-card"
              >
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-lg flex items-center justify-center transition-colors contact-icon">
                    <Phone :size="20" style="color: var(--color-background);" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h3 class="font-semibold mb-1 contact-title">Phone</h3>
                    <p class="text-sm contact-subtitle">{{ phone }}</p>
                  </div>
                </div>
              </a>

              <a
                v-if="linkedin"
                :href="linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="border-2 rounded-xl p-6 transition-all group contact-card"
              >
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-lg flex items-center justify-center transition-colors contact-icon">
                    <Linkedin :size="20" style="color: var(--color-background);" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h3 class="font-semibold mb-1 contact-title">LinkedIn</h3>
                    <p class="text-sm contact-subtitle">Professional network</p>
                  </div>
                </div>
              </a>

              <a
                href="/Rollan-Dazo-CV.pdf"
                download
                class="border-2 rounded-xl p-6 transition-all group contact-card"
              >
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-lg flex items-center justify-center transition-colors contact-icon">
                    <FileText :size="20" style="color: var(--color-background);" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h3 class="font-semibold mb-1 contact-title">Download CV</h3>
                    <p class="text-sm contact-subtitle">View full resume (PDF)</p>
                  </div>
                </div>
              </a>
            </div>

            <div class="flex items-center gap-3 pt-6 location-info">
              <MapPin :size="18" style="color: var(--color-accent);" />
              <span class="text-sm">Based in {{ location }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Mail, Phone, Linkedin, FileText, MapPin } from 'lucide-vue-next'

defineProps({
  email: String,
  phone: String,
  linkedin: String,
  location: String,
})
</script>

<style scoped>
.contact-intro {
  color: var(--color-text-primary);
  opacity: 0.9;
}

.contact-card {
  border-color: var(--color-border);
  background-color: transparent;
}

.contact-card:hover {
  border-color: var(--color-accent);
  background-color: rgba(var(--accent-rgb), 0.03);
  transform: translateY(-2px);
}

.contact-icon {
  background-color: var(--color-text-primary);
  transition: all 0.3s ease;
}

.contact-card:hover .contact-icon {
  background-color: var(--color-accent);
}

.contact-title {
  color: var(--color-text-primary);
}

.contact-subtitle {
  color: var(--color-text-secondary);
}

.contact-card-disabled {
  border-color: var(--color-border);
  cursor: not-allowed;
}

.contact-icon-disabled {
  background-color: rgba(var(--accent-rgb), 0.1);
  color: var(--color-text-secondary);
}

.contact-title-disabled {
  color: var(--color-text-secondary);
}

.contact-subtitle-disabled {
  color: var(--color-text-secondary);
  opacity: 0.6;
}

.location-info {
  color: var(--color-text-secondary);
}
</style>
