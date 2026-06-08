import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Modulos from './components/Modulos'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Modulos />
        <Footer />
      </main>
    </>
  )
}
