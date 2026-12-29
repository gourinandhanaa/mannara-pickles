import type { ReactNode } from 'react'
import { whatsappUrl } from '../lib/links'
import { WhatsAppIcon } from './Icons'

type Variant = 'primary' | 'forest' | 'mustard' | 'outline'

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 motion-reduce:hover:translate-y-0'

const variants: Record<Variant, string> = {
  primary: 'bg-terracotta text-cream hover:bg-terracotta-dark',
  forest: 'bg-forest text-cream hover:bg-forest-dark',
  mustard: 'bg-mustard text-forest-dark hover:bg-mustard-light',
  outline: 'border border-forest/25 text-forest hover:border-forest hover:shadow-none',
}

interface ButtonLinkProps {
  href: string
  variant?: Variant
  external?: boolean
  className?: string
  children: ReactNode
}

export function ButtonLink({ href, variant = 'primary', external, className = '', children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  )
}

interface WhatsAppButtonProps {
  message?: string
  variant?: Variant
  className?: string
  children?: ReactNode
}

export function WhatsAppButton({ message, variant = 'forest', className, children = 'Enquire on WhatsApp' }: WhatsAppButtonProps) {
  return (
    <ButtonLink href={whatsappUrl(message)} variant={variant} className={className} external>
      <WhatsAppIcon className="size-5" />
      {children}
    </ButtonLink>
  )
}
