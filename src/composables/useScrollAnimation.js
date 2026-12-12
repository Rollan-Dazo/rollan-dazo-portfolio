import { onMounted, onUnmounted } from 'vue'

export function useScrollAnimation() {
  let observer = null
  const animated = new Set()

  const initObserver = () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (prefersReducedMotion) {
      // Immediately show all elements without animation
      document.querySelectorAll('[data-animate]').forEach((el) => {
        el.classList.add('animate-in')
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated.has(entry.target)) {
            // Add a slight delay based on the element's data-delay attribute
            const delay = parseInt(entry.target.dataset.delay) || 0
            
            setTimeout(() => {
              entry.target.classList.add('animate-in')
              animated.add(entry.target)
            }, delay)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px',
      }
    )

    // Observe all elements with data-animate attribute
    const elements = document.querySelectorAll('[data-animate]')
    elements.forEach((el) => {
      observer.observe(el)
    })
  }

  const reinitialize = () => {
    if (observer) {
      observer.disconnect()
    }
    animated.clear()
    initObserver()
  }

  onMounted(() => {
    // Add a small delay to ensure DOM is ready
    setTimeout(initObserver, 200)
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
    animated.clear()
  })

  return {
    initObserver,
    reinitialize,
  }
}
