import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SellItemPage from './pages/SellItemPage'
import Homepage from './pages/Homepage'
import AuctionsPage from './pages/AuctionsPage'
import PageNotFound from './pages/PageNotFound'
// import Layout from './components/layout/layout'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
function App() {
  return (
    <Router>
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/auctions" element={<AuctionsPage />} />
      <Route path="/sell-item" element={<SellItemPage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  </Router>
  )
}

export default App