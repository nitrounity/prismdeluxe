const phone = document.querySelector('.phone')
const slides = [...phone.querySelectorAll('img')]
const controls = document.querySelector('.controls')
const labels = ['Gameplay', 'Pause menu', 'Cheat codes', 'Settings', 'Library']
let current = 0

function move(step) {
  slides[current].hidden = true
  current = (current + step + slides.length) % slides.length
  slides[current].hidden = false
  controls.querySelector('output').textContent = labels[current]
}
controls.hidden = false
controls.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => move(i ? 1 : -1))
})
controls.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') move(-1)
  if (event.key === 'ArrowRight') move(1)
})
let start
phone.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return
  phone.setPointerCapture(event.pointerId)
  start = event.clientX
})
phone.addEventListener('pointerup', event => {
  if (!event.isPrimary || start === undefined) return
  const delta = event.clientX - start
  if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
  start = undefined
})
phone.addEventListener('pointercancel', () => { start = undefined })
