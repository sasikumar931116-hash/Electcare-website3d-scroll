import { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Carousel({ slides, autoInterval = 5000, renderSlide }) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length)
    }, autoInterval)
  }, [slides.length, autoInterval])

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [startTimer])

  const go = (dir) => {
    setCurrent(c => (c + dir + slides.length) % slides.length)
    startTimer()
  }

  return (
    <div className="relative overflow-hidden">
      {renderSlide(slides[current], current)}
      {/* Prev / Next */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="btn-ghost btn-icon carousel-control carousel-control--previous"
      >
        <span className="arrow arrow--back">
          <ChevronLeft size={20} />
        </span>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="btn-ghost btn-icon carousel-control carousel-control--next"
      >
        <span className="arrow">
          <ChevronRight size={20} />
        </span>
      </button>
      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            onClick={() => { setCurrent(i); startTimer() }}
            className="btn-ghost carousel-dot"
          />
        ))}
      </div>
    </div>
  )
}
