import type { StoryPhoto } from '../assets/placeholderImages'

export function sortStoryPhotos(photos: StoryPhoto[]): StoryPhoto[] {
  const order = (photo: StoryPhoto) => {
    const match = photo.src.match(/(?:^|\/)main_sub_\d{1,2}_(\d+)\.[^/?#]+(?:[?#].*)?$/i)
    return match ? Number(match[1]) : Number.POSITIVE_INFINITY
  }

  return [...photos].sort((first, second) => {
    const firstOrder = order(first)
    const secondOrder = order(second)
    return firstOrder === secondOrder ? 0 : firstOrder - secondOrder
  })
}
