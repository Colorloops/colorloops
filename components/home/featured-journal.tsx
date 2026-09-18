import Link from 'next/link'

export function FeaturedJournal() {
  return (
    <section className="home-section journal-preview" aria-labelledby="featured-journal-title">
      <div className="site-container featured-head">
        <div><p className="section-kicker">心绪杂志</p><h2 id="featured-journal-title">给那些不想被催着解决的时刻，几篇慢慢读的文字。</h2></div>
        <Link href="/journal" className="text-link">看全部文章 <span aria-hidden="true">→</span></Link>
      </div>
      <div className="site-container journal-cards">
        <article><span>情绪与自我</span><h3>当你总想“再撑一下”</h3><p>也许不是你不够坚强，而是身体在提醒你停一停。</p></article>
        <article><span>关系与边界</span><h3>不回复，也可以是一种照顾自己</h3><p>在回应他人之前，先允许自己拥有一段安静。</p></article>
        <article><span>成长与选择</span><h3>方向感消失的时候</h3><p>不必马上找到答案，先把视线拉回今天。</p></article>
      </div>
    </section>
  )
}
