import { existsSync, readFileSync } from 'node:fs'
import { metadata as rootMetadata } from '@/app/layout'
import { metadata as journalMetadata } from '@/app/journal/page'
import { journalEntries } from '@/content/journal'

const approvedShareImage = '/assets/colorloops-brand-share.png'
const legacyShareImage = '/assets/colorloops-logo-transparent-light.png'

it('uses the approved Colorloops share asset for default and journal metadata', () => {
  const metadata = JSON.stringify([rootMetadata.openGraph, journalMetadata.openGraph, journalEntries])

  expect(metadata).toContain(approvedShareImage)
  expect(metadata).not.toContain(legacyShareImage)
  expect(journalEntries.every((entry) => entry.shareImage === approvedShareImage)).toBe(true)
})

it('publishes a 1200 by 630 PNG rendered from the supplied Colorloops mark', () => {
  const assetPath = `public${approvedShareImage}`
  expect(existsSync(assetPath)).toBe(true)
  if (!existsSync(assetPath)) return

  const asset = readFileSync(assetPath)
  expect(asset.subarray(1, 4).toString('ascii')).toBe('PNG')
  expect(asset.readUInt32BE(16)).toBe(1200)
  expect(asset.readUInt32BE(20)).toBe(630)

  const source = readFileSync('public/assets/colorloops-brand-share.svg', 'utf8')
  expect(source).toContain('M84 120')
  for (const color of ['#FF9A8B', '#F7B2D9', '#9B8CFF', '#6FD6E8']) expect(source).toContain(color)
})
