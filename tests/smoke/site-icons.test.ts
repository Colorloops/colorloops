import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const appFile = (name: string) => join(process.cwd(), 'app', name)

it('ships the approved Colorloops mark as the browser icon', () => {
  const svg = readFileSync(appFile('icon.svg'), 'utf8')
  expect(svg).toContain('viewBox="0 0 240 240"')
  for (const color of ['#FF9A8B', '#F7B2D9', '#9B8CFF', '#6FD6E8']) {
    expect(svg).toContain(color)
  }
  expect(svg).not.toMatch(/<text|Colorloops 彩绪/)
})

it('ships raster Apple and legacy browser icons', () => {
  const apple = readFileSync(appFile('apple-icon.png'))
  expect([...apple.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])

  const favicon = readFileSync(appFile('favicon.ico'))
  expect([...favicon.subarray(0, 4)]).toEqual([0, 0, 1, 0])
})
