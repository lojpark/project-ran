import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import type { Swiper as SwiperInstance } from 'swiper'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { placeholderImages } from '../assets/placeholderImages'
import { applyBannerColors } from '../utils/bannerColors'
import { MonthlyStory } from './MonthlyStory'

const ACTIVE_SCALE = 1.18

export function ImageCarousel({ initialIndex = 0 }: { initialIndex?: number }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const swiperRef = useRef<SwiperInstance | null>(null)
  const carouselRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const observer = new IntersectionObserver(([entry]) => {
      const swiper = swiperRef.current
      if (!swiper || swiper.destroyed) return
      if (entry.isIntersecting) swiper.autoplay.start()
      else swiper.autoplay.stop()
    })
    observer.observe(carousel)
    return () => observer.disconnect()
  }, [])

  const rememberMonth = (swiper: SwiperInstance) => {
    setActiveIndex(swiper.realIndex)
    const url = new URL(window.location.href)
    url.searchParams.set('month', String(swiper.realIndex + 1).padStart(2, '0'))
    window.history.replaceState(window.history.state, '', url)
  }

  const updateShifts = (swiper: SwiperInstance) => {
    if (swiper.destroyed) return
    const swiperEl = swiper.el
    const scale = Number(swiper.params.slidesPerView) > 1 ? ACTIVE_SCALE : 1

    const active = swiperEl.querySelector<HTMLElement>('.swiper-slide-active')
    if (!active) return

    const activeFrame = active.querySelector<HTMLElement>('.carouselFrame')
    if (!activeFrame) return

    // Use unscaled dimensions so transitions and resizes keep gaps stable.
    const pushPx = (scale - 1) * activeFrame.offsetWidth * 0.5
    const extraHeight = (scale - 1) * activeFrame.offsetHeight
    // Measure before updating layout so the page never briefly loses this space.
    swiperEl.style.setProperty('--activeScale', `${scale}`)
    swiperEl.style.setProperty('--activeExtraHeight', `${extraHeight}px`)

    swiper.slides.forEach((slide, index) => {
      const shift = slide.querySelector<HTMLElement>('.carouselFrameShift')
      if (!shift) return
      const offset = index === swiper.activeIndex ? 0 : index < swiper.activeIndex ? -pushPx : pushPx
      shift.style.setProperty('--shiftPx', `${offset}px`)
    })
  }

  return (
    <section className="carouselWrap" ref={carouselRef} aria-label="이미지 캐러셀">
      <Swiper
        id="main-carousel"
        className="carousel"
        modules={[A11y, Autoplay, Pagination]}
        initialSlide={initialIndex}
        loop
        centeredSlides
        grabCursor
        pagination={{ clickable: true }}
        a11y={{ paginationBulletMessage: '{{index}}번 이미지로 이동' }}
        autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
          rememberMonth(swiper)
          requestAnimationFrame(() => updateShifts(swiper))
        }}
        onRealIndexChange={rememberMonth}
        onResize={(swiper) => {
          requestAnimationFrame(() => updateShifts(swiper))
        }}
        onSlideChangeTransitionStart={(swiper) => {
          // Apply instantly so gaps are stable during the transition
          updateShifts(swiper)
        }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 16 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          // PC: show 5 items
          1024: { slidesPerView: 5, spaceBetween: 28 },
        }}
      >
        {placeholderImages.map((img) => (
          <SwiperSlide key={img.src} className="carouselSlide">
            <div className="carouselFrameShift">
              <div className={`carouselFrame${img.caption && !img.hasEmbeddedText ? ' carouselFrameWithCaption' : ''}`}>
                <img
                  className="carouselImg"
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  onLoad={(event) => applyBannerColors(event.currentTarget)}
                />
                {img.caption && !img.hasEmbeddedText && (
                  <div className="carouselCaption">
                    {img.caption.eyebrow && (
                      <p className="carouselCaptionEyebrow">{img.caption.eyebrow}</p>
                    )}
                    <h2 className="carouselCaptionTitle">{img.caption.title}</h2>
                    {img.caption.subtitle && (
                      <p className="carouselCaptionSubtitle">{img.caption.subtitle}</p>
                    )}
                    {img.caption.description && (
                      <p className="carouselCaptionDescription">{img.caption.description}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <MonthlyStory
        banner={placeholderImages[activeIndex]}
        index={activeIndex}
        onPrevious={() => swiperRef.current?.slidePrev()}
        onNext={() => swiperRef.current?.slideNext()}
      />
    </section>
  )
}

