'use client'

import { useEffect } from 'react'
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero'
import { useLanguage } from '@/lib/language-context'

export default function Intro() {
  const { content } = useLanguage()
  const c = content.intro

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <section id="intro">
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc="/assets/Scroll expansion/Heroes_section_video.mp4"
        bgImageSrc="/assets/Scroll expansion/Heroes_section_image.jpg"
        title={c.title}
        scrollToExpand={c.scrollToExpand}
        textBlend
      />
    </section>
  )
}
