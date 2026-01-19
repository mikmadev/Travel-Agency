import React from 'react'
import Header from './Comp/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Footer from './Comp/Footer'
import WhoWeAre from './Pages/WhoWeAre'
import BookingTerms from './Pages/BookingTerms'
import WhyBookWithUs from './Pages/WhyBookWithUs'
import Ebcpht from './Pages/Ebcpht'
import Ebcfo from './Pages/Ebcfo'
import Evfs from './Pages/Evfs'
import Langtanghelitour from './Pages/Langtanghelitour'
import Maratika from './Pages/Maratika'
import Muktinath from './Pages/Muktinath'
import Reviews from './Pages/Review'
import Contact from './Pages/Contact'
import Gtkh from './Pages/Gtkh'
import Abcpht from './Pages/Abcpht'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/about" element={<WhoWeAre />} />
        <Route path="/btc" element={<BookingTerms />} />
        <Route path="/wbwu" element={<WhyBookWithUs />} />
        <Route path="/Ebcpht" element={<Ebcpht />} />
        <Route path="/Ebcfo" element={<Ebcfo />} />
        <Route path="/Evfs" element={<Evfs />} />
        <Route path="/Lht" element={<Langtanghelitour />} />
        <Route path="/Maratika" element={<Maratika />} />
        <Route path="/Muktinath" element={<Muktinath />} />
        <Route path="/review" element={<Reviews />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/gtkh" element={<Gtkh />} />
        <Route path="/Abcpht" element={<Abcpht />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
