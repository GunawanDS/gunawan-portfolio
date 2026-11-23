export default defineNuxtPlugin(() => {
  if (process.env.NODE_ENV !== 'production') return

  const isEditable = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) return false
    const tag = target.tagName
    return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
  }

  document.addEventListener('copy', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault()
    }
  })

  document.addEventListener('cut', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault()
    }
  })
})
