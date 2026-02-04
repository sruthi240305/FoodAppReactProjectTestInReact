import Header from './components/Header'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import MenuSearch from './components/MenuSearch'
import CategoryFilter from './components/CategoryFilter'
import OffersSection from './components/OffersSection'
import ProductGrid from './components/ProductGrid'
import InfoSections from './components/InfoSections'
import LocationMap from './components/LocationMap'
import CustomerReviews from './components/CustomerReviews'
import SimilarRestaurants from './components/SimilarRestaurants'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <Navigation />
      <HeroSection />
      <MenuSearch />
      <CategoryFilter />
      <OffersSection />
      <ProductGrid />
      <InfoSections />
      <LocationMap />
      <CustomerReviews />
      <SimilarRestaurants />
      <Footer />
    </div>
  )
}

export default App
