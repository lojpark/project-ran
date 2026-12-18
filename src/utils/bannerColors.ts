// Sample the same centered crop that object-fit: cover displays in each banner.
export function applyBannerColors(image: HTMLImageElement) {
  const frame = image.closest<HTMLElement>('.carouselFrameWithCaption')
  if (!frame || !image.naturalWidth || !image.naturalHeight) return

  const canvas = document.createElement('canvas')
  canvas.width = 40
  canvas.height = 65
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return

  try {
    const ratio = 1170 / 1905
    const width = Math.min(image.naturalWidth, image.naturalHeight * ratio)
    const height = width / ratio
    context.drawImage(
      image,
      (image.naturalWidth - width) / 2,
      (image.naturalHeight - height) / 2,
      width,
      height,
      0,
      0,
      canvas.width,
      canvas.height,
    )

    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
    const buckets = Array.from({ length: 24 }, () => ({ weight: 0, saturation: 0 }))
    let colorfulPixels = 0
    let opaquePixels = 0

    for (let index = 0; index < data.length; index += 4) {
      if (data[index + 3] < 200) continue
      opaquePixels++
      const red = data[index] / 255
      const green = data[index + 1] / 255
      const blue = data[index + 2] / 255
      const max = Math.max(red, green, blue)
      const min = Math.min(red, green, blue)
      const delta = max - min
      const lightness = (max + min) / 2
      if (!delta || lightness < 0.1 || lightness > 0.9) continue

      const saturation = delta / (1 - Math.abs(2 * lightness - 1))
      if (saturation < 0.15) continue
      colorfulPixels++

      let hue = max === red
        ? (green - blue) / delta
        : max === green
          ? (blue - red) / delta + 2
          : (red - green) / delta + 4
      hue = (hue * 60 + 360) % 360
      const weight = saturation ** 2 * (1 - Math.abs(lightness - 0.5))
      const bucket = buckets[Math.round(hue / 15) % buckets.length]
      bucket.weight += weight
      bucket.saturation += saturation * weight
    }

    const dominant = buckets.reduce((best, bucket, index) => (
      bucket.weight > buckets[best].weight ? index : best
    ), 0)
    const bucket = buckets[dominant]
    const hue = dominant * 15
    // Monochrome photos receive a neutral silver palette.
    const saturation = bucket.weight && colorfulPixels > opaquePixels * 0.03
      ? Math.round(Math.min(78, Math.max(35, bucket.saturation / bucket.weight * 100)))
      : 0

    frame.style.setProperty('--captionTitleColor', `hsl(${hue} ${saturation * 0.55}% 94%)`)
    frame.style.setProperty('--captionAccentColor', `hsl(${hue} ${saturation}% 82%)`)
    frame.style.setProperty('--captionTextColor', `hsl(${hue} ${saturation * 0.25}% 96%)`)
    frame.style.setProperty('--captionRuleColor', `hsl(${hue} ${saturation}% 82% / 0.65)`)
  } catch {
    // Keep the CSS fallback palette if a remote image disallows pixel access.
  }
}
