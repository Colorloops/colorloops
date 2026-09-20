import { getSiteOrigin } from '@/lib/site-origin'

it('uses the confirmed Colorloops production origin when unconfigured', () => {
  expect(getSiteOrigin({}).href).toBe('https://colorloops.app/')
})

it('uses the explicitly configured non-localhost origin before the deployment origin', () => {
  expect(getSiteOrigin({ NEXT_PUBLIC_SITE_URL: 'https://brand.example.test/', VERCEL_URL: 'preview.example.test' }).href).toBe('https://brand.example.test/')
  expect(getSiteOrigin({ VERCEL_URL: 'preview.example.test' }).href).toBe('https://preview.example.test/')
})

it.each(['javascript:alert(1)', 'not a url', 'https://user:secret@example.test', 'https://example.test/path', 'https://example.test/?tracking=yes', 'https://example.test/#section'])('rejects malformed or non-origin configuration: %s', (value) => {
  expect(() => getSiteOrigin({ NEXT_PUBLIC_SITE_URL: value })).toThrow('NEXT_PUBLIC_SITE_URL')
})
