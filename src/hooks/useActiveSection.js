import { useEffect, useRef, useState } from 'react'

export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])
  const observerRef = useRef(null)

  useEffect(() => {
    const handleIntersect = (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible.length > 0) setActiveId(visible[0].target.id)
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [sectionIds])

  return activeId
}
