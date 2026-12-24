import { ArrowUpRight } from 'lucide-react'
import type { Product } from '../../data/types'
import { PARTNERS } from '../../data/partners'
import { buyLinkProps } from '../../data/buyLink'
import type { Lang } from '../../i18n/useLang'
import { SHOP_COPY } from '../../locales/shopCopy'

export default function BuyButton({
  product,
  sid,
  lang,
  size = 'lg',
}: {
  product: Product
  sid: string
  lang: Lang
  size?: 'sm' | 'lg'
}) {
  const partner = PARTNERS[product.partnerId]
  const t = SHOP_COPY[lang].product
  const props = buyLinkProps(product, sid)
  const pad = size === 'lg' ? 'min-h-[52px] px-7 py-3.5 text-[16.5px]' : 'min-h-11 px-5 py-2.5 text-[15px]'
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#DB2777] font-bold text-white shadow-[0_14px_26px_-16px_rgba(190,24,93,0.85)] transition-[transform,background-color] duration-150 hover:-translate-y-[1px] hover:bg-[#BE185D] ${pad}`}
    >
      {t.buyAt(partner.name)}
      <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  )
}
