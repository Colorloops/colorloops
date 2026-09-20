import { render, screen, within } from '@testing-library/react'
import AboutPage from '@/app/about/page'

it('explains the Colorloops story and keeps assessments, AI support, and urgent help distinct', () => {
  render(<AboutPage />)

  expect(screen.getByRole('heading', { level: 1, name: '关于 Colorloops 彩绪' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: '两种自我了解，不同的使用方式' })).toBeInTheDocument()

  const comparison = screen.getByLabelText('专业自测与彩绪探索的区别')
  expect(within(comparison).getByRole('heading', { name: '专业自测' })).toBeInTheDocument()
  expect(within(comparison).getByRole('heading', { name: '彩绪探索' })).toBeInTheDocument()
  expect(comparison).toHaveTextContent('不是临床诊断')
  expect(comparison).toHaveTextContent('趣味性自我探索')

  expect(screen.getByRole('heading', { name: '有些时刻，请优先寻求真实世界的帮助' })).toBeInTheDocument()
  expect(screen.getByText(/AI 情绪陪伴不替代心理咨询/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '访问创造者页面' })).toHaveAttribute('href', 'https://me.colorloops.app')
  expect(screen.queryByRole('link', { name: /简历/ })).not.toBeInTheDocument()
  expect(document.body).not.toHaveTextContent('个人履历')
})
