'use client'

import { useEffect } from 'react'
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero'
import { content } from '@/lib/content'

const c = content.intro

export default function Intro() {
  useEffect(() => {
    window.scrollTo(0, 0)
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
