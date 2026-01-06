// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault()
    const target = document.querySelector(anchor.getAttribute('href'))
    target?.scrollIntoView({ behavior: 'smooth' })
  })
})

// Animate sections on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.8s ease-out'
    }
  })
}, { threshold: 0.1 })

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section)
})
