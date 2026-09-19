import Image from 'next/image'
import Link from 'next/link'

export function BrandLogo({ markOnly = false }: { markOnly?: boolean }) {
  return (
    <Link href="/" className="brand-logo" aria-label="Colorloops 彩绪首页">
      <Image src="/assets/colorloops.svg" width={48} height={48} alt="" loading="eager" />
      {!markOnly && <span>Colorloops 彩绪</span>}
    </Link>
  )
}
