import { render, screen } from '@testing-library/react'
import HomePage from '@/app/page'

it('renders the approved Colorloops brand lockup and headline', () => {
  render(<HomePage />)
  expect(screen.getByText('Colorloops 彩绪')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: '让心绪有颜色，让陪伴有回响。' })).toBeInTheDocument()
})
