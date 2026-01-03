import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import CategoryFilter from './components/CategoryFilter';
import BrandsMarquee from './components/BrandsMarquee';
import LuxurySection from './components/LuxurySection';
import AppBanner from './components/AppBanner';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Marquee />
        <Navbar />
        <main>
          <Hero />
          <BrandsMarquee />
          <CategoryFilter />
          <ProductGrid title="Trending Now" />
          <LuxurySection />
          <ProductGrid title="New Arrivals" />
          <AppBanner />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
