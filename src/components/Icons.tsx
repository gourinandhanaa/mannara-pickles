import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export const WhatsAppIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.07.89.91-2.99-.2-.31a8.18 8.18 0 1 1 6.84 3.73Zm4.5-6.12c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.47-.28Z" />
  </svg>
)

export const InstagramIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
  </svg>
)

export const PinIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...props}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const JarIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke} {...props}>
    <rect x="9" y="4" width="14" height="4" rx="1" />
    <path d="M10 8c0 2-3 3-3 6v11a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V14c0-3-3-4-3-6M7 17h18M7 23h18" />
  </svg>
)

export const HomeIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke} {...props}>
    <path d="M4 15 16 5l12 10M7 13v14h18V13M13 27v-8h6v8" />
  </svg>
)

export const LeafIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke} {...props}>
    <path d="M6 26C6 12 15 5 27 5c0 13-7 21-19 21M5 28c4-8 9-12 15-16" />
  </svg>
)

export const HillsIcon = (props: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke} {...props}>
    <path d="M3 25 12 11l6 9 3-4 8 9ZM3 29h26" />
    <circle cx="23" cy="8" r="3" />
  </svg>
)
