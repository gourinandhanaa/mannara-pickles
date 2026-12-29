import { site } from '../config/site'
import { whatsappUrl } from '../lib/links'
import { InstagramIcon, WhatsAppIcon } from './Icons'

const item = 'inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-5 py-2.5 text-sm'
const link = `${item} transition duration-300 hover:-translate-y-0.5 hover:border-mustard hover:text-mustard`

/** For use on dark backgrounds. */
export function SocialLinks({ whatsapp = true }: { whatsapp?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3 text-cream">
      <li>
        {site.social.instagram && (
          <a
            className="grid size-11 place-items-center rounded-full border border-cream/20 transition duration-300 hover:-translate-y-0.5 hover:border-mustard hover:text-mustard"
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MANNARA on Instagram"
            title="Instagram"
          >
            <InstagramIcon className="size-5" />
          </a>
        )}
      </li>
      {whatsapp && (
        <li>
          <a className={link} href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </li>
      )}
    </ul>
  )
}
