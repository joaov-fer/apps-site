const revealElements = document.querySelectorAll('.reveal')

function revealVisible(entries, observer) {
  const visibleEntries = entries.filter((entry) => entry.isIntersecting)
  for (const entry of visibleEntries) {
    entry.target.classList.add('seen')
    observer.unobserve(entry.target)
  }
}

const revealObserver = new IntersectionObserver(revealVisible, { threshold: 0.15 })
revealElements.forEach((element) => revealObserver.observe(element))
