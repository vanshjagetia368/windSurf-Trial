import { useEffect, useRef, useState } from 'react'

export const useScrollReveal = () => {
  const [revealedElements, setRevealedElements] = useState(new Set())
  const observerRef = useRef(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedElements((prev) => new Set(prev).add(entry.target))
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    // Observe all elements with scroll-reveal class
    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => observerRef.current.observe(el))

    return () => {
      if (observerRef.current) {
        elements.forEach((el) => observerRef.current.unobserve(el))
      }
    }
  }, [])

  return revealedElements
}
