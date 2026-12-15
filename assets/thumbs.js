window.makeThumbs = function makeThumbs() {
  const size = 192
  const draw = (painter) => {
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    painter(context)
    return canvas.toDataURL('image/png')
  }
  const rounded = (context, x, y, width, height, radius) => {
    context.beginPath()
    context.roundRect(x, y, width, height, radius)
  }
  const photo = (sky, sea, sand, sun) => draw((context) => {
    const skyGradient = context.createLinearGradient(0, 0, 0, size)
    skyGradient.addColorStop(0, sky[0])
    skyGradient.addColorStop(1, sky[1])
    rounded(context, 8, 8, 176, 176, 22)
    context.save()
    context.clip()
    context.fillStyle = skyGradient
    context.fillRect(0, 0, size, size)
    context.fillStyle = sun
    context.beginPath()
    context.arc(130, 70, 24, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = sea
    context.fillRect(0, 110, size, 40)
    context.fillStyle = sand
    context.beginPath()
    context.moveTo(0, 150)
    context.quadraticCurveTo(96, 125, 192, 150)
    context.lineTo(192, 192)
    context.lineTo(0, 192)
    context.fill()
    context.restore()
  })
  const mountains = (top, bottom, peak) => draw((context) => {
    const gradient = context.createLinearGradient(0, 0, 0, size)
    gradient.addColorStop(0, top)
    gradient.addColorStop(1, bottom)
    rounded(context, 8, 8, 176, 176, 22)
    context.save()
    context.clip()
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
    context.fillStyle = peak
    context.beginPath()
    context.moveTo(0, 170)
    context.lineTo(60, 80)
    context.lineTo(100, 130)
    context.lineTo(140, 70)
    context.lineTo(192, 160)
    context.lineTo(192, 192)
    context.lineTo(0, 192)
    context.fill()
    context.restore()
  })
  const page = (band, label, lineColor) => draw((context) => {
    context.fillStyle = '#ffffff'
    rounded(context, 38, 16, 116, 160, 10)
    context.fill()
    context.strokeStyle = 'rgba(0,0,0,0.12)'
    context.lineWidth = 2
    context.stroke()
    context.fillStyle = lineColor
    for (let line = 0; line < 7; line += 1) context.fillRect(54, 46 + line * 14, line % 3 === 2 ? 52 : 84, 6)
    context.fillStyle = band
    rounded(context, 54, 140, 84, 24, 6)
    context.fill()
    context.fillStyle = '#ffffff'
    context.font = 'bold 15px -apple-system, sans-serif'
    context.textAlign = 'center'
    context.fillText(label, 96, 157)
  })
  const sheet = () => draw((context) => {
    context.fillStyle = '#ffffff'
    rounded(context, 26, 30, 140, 132, 10)
    context.fill()
    context.strokeStyle = '#1f9d55'
    context.lineWidth = 2
    for (let column = 0; column <= 4; column += 1) {
      context.beginPath()
      context.moveTo(26 + column * 35, 54)
      context.lineTo(26 + column * 35, 162)
      context.stroke()
    }
    for (let row = 0; row <= 4; row += 1) {
      context.beginPath()
      context.moveTo(26, 54 + row * 27)
      context.lineTo(166, 54 + row * 27)
      context.stroke()
    }
    context.fillStyle = '#1f9d55'
    rounded(context, 26, 30, 140, 24, 10)
    context.fill()
  })
  const video = () => draw((context) => {
    const gradient = context.createLinearGradient(0, 0, size, size)
    gradient.addColorStop(0, '#1e1b4b')
    gradient.addColorStop(1, '#7c3aed')
    rounded(context, 8, 30, 176, 132, 18)
    context.fillStyle = gradient
    context.fill()
    context.fillStyle = 'rgba(255,255,255,0.92)'
    context.beginPath()
    context.moveTo(82, 70)
    context.lineTo(82, 122)
    context.lineTo(124, 96)
    context.fill()
  })
  const logo = () => draw((context) => {
    const gradient = context.createLinearGradient(0, 0, 0, size)
    gradient.addColorStop(0, '#ffd65c')
    gradient.addColorStop(1, '#ffb81c')
    rounded(context, 24, 24, 144, 144, 36)
    context.fillStyle = gradient
    context.fill()
    context.strokeStyle = '#1c1c1f'
    context.lineWidth = 12
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.beginPath()
    context.moveTo(96, 54)
    context.lineTo(96, 104)
    context.moveTo(76, 86)
    context.lineTo(96, 106)
    context.lineTo(116, 86)
    context.moveTo(58, 112)
    context.lineTo(58, 136)
    context.lineTo(134, 136)
    context.lineTo(134, 112)
    context.stroke()
  })
  const screenshot = () => draw((context) => {
    rounded(context, 14, 34, 164, 124, 12)
    context.fillStyle = '#e9eef6'
    context.fill()
    context.fillStyle = '#c7d2e4'
    context.fillRect(14, 34, 164, 18)
    context.fillStyle = '#6b7cff'
    rounded(context, 28, 66, 60, 76, 8)
    context.fill()
    context.fillStyle = '#9aa7bd'
    for (let line = 0; line < 5; line += 1) context.fillRect(100, 70 + line * 14, 64 - (line % 2) * 18, 6)
  })
  const zip = () => draw((context) => {
    context.fillStyle = '#f2f2f5'
    rounded(context, 46, 16, 100, 160, 12)
    context.fill()
    context.strokeStyle = 'rgba(0,0,0,0.12)'
    context.lineWidth = 2
    context.stroke()
    context.fillStyle = '#9b9ba5'
    for (let step = 0; step < 6; step += 1) context.fillRect(step % 2 === 0 ? 88 : 96, 24 + step * 12, 8, 8)
    rounded(context, 84, 98, 24, 30, 5)
    context.fill()
  })
  return {
    beach: photo(['#7dd3fc', '#bae6fd'], '#0ea5e9', '#fde68a', '#fff7ae'),
    sunset: photo(['#fb7185', '#fdba74'], '#7c3aed', '#fcd34d', '#fff1c1'),
    photo1: mountains('#93c5fd', '#e0f2fe', '#334155'),
    photo2: mountains('#fda4af', '#fde68a', '#1f2937'),
    contract: page('#ef4444', 'PDF', '#cbd5e1'),
    invoice: page('#ef4444', 'PDF', '#cbd5e1'),
    slides: page('#f97316', 'PDF', '#cbd5e1'),
    work1: page('#3b82f6', 'PDF', '#cbd5e1'),
    budget: sheet(),
    demo: video(),
    logo: logo(),
    screenshot: screenshot(),
    work2: screenshot(),
    zip: zip()
  }
}
