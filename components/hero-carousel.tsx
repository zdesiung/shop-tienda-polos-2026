"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const carouselImages = [
  {
    src: "/images/gemini-generated-image-ne96tfne96tfne96.png",
    alt: "Fas Se Summer Bashio - Teal Collection",
  },
  {
    src: "/images/gemini-generated-image-vircurvircurvirc.png",
    alt: "Summer Collection - Dual Style",
  },
  {
    src: "/images/leonardo-phoenix-prompt-a-summerthemed-desktop-wallpaper-feat-37977.png",
    alt: "Summer Beach Collection - Magenta",
  },
]

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-muted">
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={image.src || "/placeholder.svg"}
            alt={image.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? "bg-white w-8" : "bg-white/50"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
