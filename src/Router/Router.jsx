import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Login from '../components/login/Login'
import Products from '../components/products/Products'
import Users from '../components/users/Users'
import Dash from '../components/dashboard/Dash'

const AppRouter = () => {
  const token = localStorage.getItem("token")
  const location = useLocation()

  return (
    <Routes>
      {!token ? (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" state={{ from: location }} replace />} />
        </>
      ) : (
        <>
          <Route path="/" element={<Dash />} />
          <Route path="/products" element={<Products />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      )}
    </Routes>
  )
}

export default AppRouter
