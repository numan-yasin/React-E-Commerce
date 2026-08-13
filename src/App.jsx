import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import Shop from './Components/Shop.jsx'
import OnSale from './Components/OnSale.jsx'
import OrderSummary from './Components/OrderSummary.jsx'
import Login from './Components/Login.jsx'

const ProtectedRoute = ({ children }) => {
  return useSelector((state) => state.auth.isLoggedIn) ? children : <Navigate to="/login" replace />
}

function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  
  return (
    <BrowserRouter>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={isLoggedIn ? <Navigate to="/shop" replace /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={!isLoggedIn ? <Login /> : <Navigate to="/shop" replace />} />
          <Route path="/shop" element={
            <ProtectedRoute>
              <Shop />
            </ProtectedRoute>
          } />
          <Route path="/on-sale" element={
            <ProtectedRoute>
              <OnSale />
            </ProtectedRoute>
          } />
          <Route path="/order-summary" element={
            <ProtectedRoute>
              <OrderSummary />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
