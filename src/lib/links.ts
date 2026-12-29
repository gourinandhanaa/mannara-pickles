import { site } from '../config/site'

/** Builds a WhatsApp link with a prefilled message. Without a number, WhatsApp asks who to send to. */
export function whatsappUrl(message: string = site.contact.generalMessage): string {
  const number = site.contact.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const fullLocation = [site.location.town, site.location.district, site.location.state].join(', ')
