import { useEffect, useRef } from 'react'
import AppV7V1 from '@/AppV7V1.tsx'

const heroVideoSrc = `${import.meta.env.BASE_URL}media/v7/hero-background.mp4`

function applyV7V2Variant(root: HTMLDivElement | null) {
  if (!root) {
    return
  }

  const theme = root.querySelector<HTMLElement>('.v5-theme')

  if (!theme) {
    return
  }

  theme.classList.add('v7-v2-live-variant')

  const heroSection = theme.querySelector<HTMLElement>('main section:first-of-type')
  const heroGrid = heroSection?.querySelector<HTMLElement>(':scope > .mx-auto.grid')
  const heroCopyColumn = heroGrid?.firstElementChild as HTMLElement | null
  const heroFormColumn = heroGrid?.lastElementChild as HTMLElement | null

  heroSection?.classList.add('v7-hero-section')
  heroGrid?.classList.add('v7-hero-grid')
  heroCopyColumn?.classList.add('v7-hero-copy-column')
  heroFormColumn?.classList.add('v7-hero-form-column')

  if (!heroSection) {
    return
  }

  let video = heroSection.querySelector<HTMLVideoElement>('.v7-hero-video')

  if (!video) {
    const shell = document.createElement('div')
    shell.className = 'v7-hero-video-shell'
    shell.setAttribute('aria-hidden', 'true')

    video = document.createElement('video')
    video.className = 'v7-hero-video'
    video.autoplay = true
    video.muted = true
    video.loop = true
    video.playsInline = true
    video.preload = 'auto'
    video.disablePictureInPicture = true

    const source = document.createElement('source')
    source.src = heroVideoSrc
    source.type = 'video/mp4'

    video.appendChild(source)
    shell.appendChild(video)
    heroSection.prepend(shell)
  }

  video.play().catch(() => undefined)
}

function AppV7V2() {
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = rootRef.current

    if (!root) {
      return
    }

    const apply = () => {
      window.requestAnimationFrame(() => {
        applyV7V2Variant(root)
      })
    }

    apply()

    const observer = new MutationObserver(() => {
      apply()
    })

    observer.observe(root, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef}>
      <AppV7V1 />
    </div>
  )
}

export default AppV7V2
