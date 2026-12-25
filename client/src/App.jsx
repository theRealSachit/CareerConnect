import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/home/Hero'
import Stats from './components/home/Stats'
import CTA from './components/home/CTA'
import Categories from './components/home/Categories'
import FeaturedJobs from './components/home/FeaturedJobs'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <FeaturedJobs />
        <CTA />
        <Categories />
      </main>
      <Footer />
    </>
  )
}
export default App