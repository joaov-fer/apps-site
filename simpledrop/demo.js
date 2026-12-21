const thumbnails = window.makeThumbs()
const desk = document.getElementById('desk')
const shelf = document.getElementById('demo-shelf')
const shelfList = document.getElementById('demo-list')
const shelfEmpty = document.getElementById('demo-empty')
const shelfCount = document.getElementById('demo-count')
const edgeHandle = document.getElementById('demo-handle')
const tourCursor = document.getElementById('demo-cursor')
const deskClock = document.getElementById('desk-clock')
const hint = document.getElementById('demo-hint')

const EDGE_REACH_PX = 150
const CLOSE_DELAY_MS = 700
const TOUR_DELAY_MS = 1600
const TOUR_EASING = 'cubic-bezier(0.45, 0.05, 0.25, 1)'

const DESK_FILES = [
  { id: 'beach', name: { pt: 'Praia.jpg', en: 'Beach.jpg', es: 'Playa.jpg' }, kind: 'JPG' },
  { id: 'contract', name: { pt: 'Contrato.pdf', en: 'Contract.pdf', es: 'Contrato.pdf' }, kind: 'PDF' },
  { id: 'logo', name: { pt: 'Logo.png', en: 'Logo.png', es: 'Logo.png' }, kind: 'PNG' },
  { id: 'demo', name: { pt: 'Demo.mov', en: 'Demo.mov', es: 'Demo.mov' }, kind: 'MOV' }
]

const drag = { file: null, ghost: null, source: null, origin: null }
const shelfItems = []
let closeTimer = null
let hasInteracted = false
let isTourRunning = false

function pageLanguage() {
  return document.documentElement.lang || 'pt-BR'
}

function fileName(file) {
  const language = pageLanguage().slice(0, 2)
  return file.name[language] ?? file.name.en
}

function fileById(fileId) {
  return DESK_FILES.find((file) => file.id === fileId)
}

function buildDeskIcon(file) {
  const icon = document.createElement('button')
  const image = document.createElement('img')
  const label = document.createElement('span')
  icon.className = 'desk-file'
  icon.dataset.id = file.id
  icon.type = 'button'
  image.src = thumbnails[file.id]
  image.alt = ''
  image.draggable = false
  label.textContent = fileName(file)
  icon.append(image, label)
  return icon
}

function buildShelfRow(file) {
  const row = document.createElement('li')
  const image = document.createElement('img')
  const text = document.createElement('span')
  const name = document.createElement('strong')
  const kind = document.createElement('small')
  row.className = 'demo-row'
  row.dataset.id = file.id
  image.src = thumbnails[file.id]
  image.alt = ''
  image.draggable = false
  name.textContent = fileName(file)
  kind.textContent = file.kind
  text.append(name, kind)
  row.append(image, text)
  return row
}

function renderShelf() {
  const rows = shelfItems.map(buildShelfRow)
  const itemCount = shelfItems.length
  shelfList.replaceChildren(...rows)
  shelfEmpty.hidden = itemCount > 0
  shelfCount.textContent = itemCount
}

function openShelf() {
  clearTimeout(closeTimer)
  shelf.classList.add('open')
  desk.classList.add('shelf-open')
}

function closeShelf() {
  shelf.classList.remove('open', 'drop-target')
  desk.classList.remove('shelf-open')
}

function scheduleClose() {
  clearTimeout(closeTimer)
  const isDragging = Boolean(drag.file)
  if (isDragging) return
  closeTimer = setTimeout(closeShelf, CLOSE_DELAY_MS)
}

function isNearEdge(pointerX) {
  const deskBox = desk.getBoundingClientRect()
  const distanceToEdge = deskBox.right - pointerX
  return distanceToEdge < EDGE_REACH_PX
}

function isOverShelf(pointerX, pointerY) {
  const shelfBox = shelf.getBoundingClientRect()
  const isInsideX = pointerX >= shelfBox.left && pointerX <= shelfBox.right
  const isInsideY = pointerY >= shelfBox.top && pointerY <= shelfBox.bottom
  return shelf.classList.contains('open') && isInsideX && isInsideY
}

function placeGhost(pointerX, pointerY) {
  drag.ghost.style.translate = `${pointerX - 32}px ${pointerY - 32}px`
}

function createGhost(file) {
  const ghost = document.createElement('img')
  ghost.className = 'demo-ghost'
  ghost.src = thumbnails[file.id]
  ghost.alt = ''
  document.body.append(ghost)
  return ghost
}

function startDrag(file, source, pointer) {
  drag.file = file
  drag.source = source
  drag.origin = source.getBoundingClientRect()
  drag.ghost = createGhost(file)
  placeGhost(pointer.x, pointer.y)
  desk.classList.add('dragging')
  hint.classList.add('done')
}

function trackDrag(pointerX, pointerY) {
  placeGhost(pointerX, pointerY)
  const isComingFromDesk = drag.source.classList.contains('desk-file')
  const shouldOpen = isComingFromDesk && isNearEdge(pointerX)
  const isOnShelf = isOverShelf(pointerX, pointerY)
  if (shouldOpen) openShelf()
  shelf.classList.toggle('drop-target', isComingFromDesk && (isOnShelf || shouldOpen))
}

function moveToShelf(file) {
  const deskIcon = desk.querySelector(`.desk-file[data-id="${file.id}"]`)
  deskIcon.classList.add('gone')
  shelfItems.unshift(file)
  renderShelf()
}

function moveToDesk(file) {
  const itemIndex = shelfItems.findIndex((item) => item.id === file.id)
  const deskIcon = desk.querySelector(`.desk-file[data-id="${file.id}"]`)
  shelfItems.splice(itemIndex, 1)
  deskIcon.classList.remove('gone')
  renderShelf()
}

function finishDrag(pointerX, pointerY) {
  const isComingFromDesk = drag.source.classList.contains('desk-file')
  const landsOnShelf = isOverShelf(pointerX, pointerY) || isNearEdge(pointerX)
  const landsOnDesk = !isOverShelf(pointerX, pointerY)
  if (isComingFromDesk && landsOnShelf) moveToShelf(drag.file)
  if (!isComingFromDesk && landsOnDesk) moveToDesk(drag.file)
  drag.ghost.remove()
  drag.file = null
  desk.classList.remove('dragging')
  shelf.classList.remove('drop-target')
  if (!isComingFromDesk && landsOnDesk) scheduleClose()
}

function handlePointerDown(event) {
  const source = event.target.closest('.desk-file:not(.gone), .demo-row')
  if (!source || isTourRunning) return
  event.preventDefault()
  hasInteracted = true
  const file = fileById(source.dataset.id)
  const pointer = { x: event.clientX, y: event.clientY }
  startDrag(file, source, pointer)
}

function handlePointerMove(event) {
  if (!drag.file) return
  trackDrag(event.clientX, event.clientY)
}

function handlePointerUp(event) {
  if (!drag.file) return
  finishDrag(event.clientX, event.clientY)
}

function handleShelfLeave() {
  scheduleClose()
}

function handleShelfEnter() {
  clearTimeout(closeTimer)
}

function handleHandleEnter() {
  hasInteracted = true
  openShelf()
}

function wait(durationMs) {
  return new Promise((resolve) => setTimeout(resolve, durationMs))
}

function centerOf(element) {
  const box = element.getBoundingClientRect()
  const deskBox = desk.getBoundingClientRect()
  return { x: box.left - deskBox.left + box.width / 2, y: box.top - deskBox.top + box.height / 2 }
}

async function glideCursor(from, to, durationMs) {
  const frames = [{ translate: `${from.x}px ${from.y}px` }, { translate: `${to.x}px ${to.y}px` }]
  const timing = { duration: durationMs, easing: TOUR_EASING, fill: 'forwards' }
  const animation = tourCursor.animate(frames, timing)
  await animation.finished
}

async function playTour() {
  if (hasInteracted || isTourRunning) return
  isTourRunning = true
  const file = fileById('beach')
  const icon = desk.querySelector('.desk-file[data-id="beach"]')
  const start = centerOf(icon)
  const edge = centerOf(edgeHandle)
  const restingPoint = { x: start.x - 80, y: start.y + 90 }
  const dropPoint = { x: edge.x - 130, y: edge.y }
  tourCursor.classList.add('visible')
  await glideCursor(restingPoint, start, 700)
  tourCursor.classList.add('carrying')
  tourCursor.querySelector('img').src = thumbnails[file.id]
  icon.classList.add('lifted')
  desk.classList.add('dragging')
  await glideCursor(start, dropPoint, 1300)
  openShelf()
  shelf.classList.add('drop-target')
  await wait(500)
  icon.classList.remove('lifted')
  tourCursor.classList.remove('carrying')
  moveToShelf(file)
  desk.classList.remove('dragging')
  shelf.classList.remove('drop-target')
  await wait(1500)
  await glideCursor(dropPoint, restingPoint, 900)
  tourCursor.classList.remove('visible')
  closeShelf()
  isTourRunning = false
}

function startTourWhenSeen(entries, observer) {
  const isVisible = entries.some((entry) => entry.isIntersecting)
  if (!isVisible) return
  observer.disconnect()
  setTimeout(playTour, TOUR_DELAY_MS)
}

function showClock() {
  const now = new Date()
  const language = pageLanguage()
  const dateFormatter = new Intl.DateTimeFormat(language, { weekday: 'short', day: 'numeric', month: 'short' })
  const timeFormatter = new Intl.DateTimeFormat(language, { hour: '2-digit', minute: '2-digit' })
  const dateText = dateFormatter.format(now)
  const cleanDate = dateText.replaceAll('.', '').replaceAll(',', '').replace(' de ', ' ')
  const timeText = timeFormatter.format(now)
  deskClock.textContent = `${cleanDate}   ${timeText}`
}

function relabelForLanguage() {
  for (const icon of desk.querySelectorAll('.desk-file')) {
    const file = fileById(icon.dataset.id)
    const label = icon.querySelector('span')
    label.textContent = fileName(file)
  }
  renderShelf()
  showClock()
}

const deskIcons = DESK_FILES.map(buildDeskIcon)
desk.querySelector('.desk-files').append(...deskIcons)
renderShelf()
showClock()
setInterval(showClock, 30000)
document.addEventListener('idioma', relabelForLanguage)

desk.addEventListener('pointerdown', handlePointerDown)
window.addEventListener('pointermove', handlePointerMove)
window.addEventListener('pointerup', handlePointerUp)
edgeHandle.addEventListener('pointerenter', handleHandleEnter)
edgeHandle.addEventListener('pointerleave', handleShelfLeave)
shelf.addEventListener('pointerenter', handleShelfEnter)
shelf.addEventListener('pointerleave', handleShelfLeave)

const tourObserver = new IntersectionObserver(startTourWhenSeen, { threshold: 0.6 })
tourObserver.observe(desk)

const demoVideo = document.querySelector('#video video')

function playVideoWhenSeen(entries) {
  const isVisible = entries.some((entry) => entry.isIntersecting)
  if (isVisible) demoVideo.play().catch(() => {})
  if (!isVisible) demoVideo.pause()
}

const videoObserver = new IntersectionObserver(playVideoWhenSeen, { threshold: 0.4 })
videoObserver.observe(demoVideo)
