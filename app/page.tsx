import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import Availability from './components/Availability';
import Footer from './components/Footer';

export default function Home(){
  return(
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Hero />
      <ProductSection />
      <Availability />
      <Footer />
    </main>
  )
}