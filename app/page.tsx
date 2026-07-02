import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { FeaturedProduct } from '@/components/featured-product'
import { Products } from '@/components/products'
import { Projects } from '@/components/projects'
import { Resume } from '@/components/resume'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <FeaturedProduct />
        <Products />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
