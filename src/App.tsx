import { Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'
import DestinationDetail from './pages/DestinationDetail'
import useTheme from './hooks/useTheme'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <ScrollToTop />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/destination/:id" element={<DestinationDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
