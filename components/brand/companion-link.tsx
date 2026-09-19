import type { ReactNode } from 'react'

// The destination remains unset until the real companion product URL is supplied.
export function getCompanionUrl(): string | undefined {
  const configuredUrl = process.env.NEXT_PUBLIC_COMPANION_URL?.trim()
  if (!configuredUrl) return undefined

  try {
    const url = new URL(configuredUrl)
    const isHttp = url.protocol === 'https:' || url.protocol === 'http:'
    return isHttp && !url.username && !url.password ? url.href : undefined
  } catch {
    return undefined
  }
}

export function CompanionLink({ children, className }: { children: ReactNode; className?: string }) {
  const href = getCompanionUrl()

  return href ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <button type="button" className={className} disabled title="陪伴入口暂未开放">{children}</button>
  )
}
