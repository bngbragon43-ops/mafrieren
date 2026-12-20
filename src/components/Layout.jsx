import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Snow from './Snow.jsx'
import Lights from './Lights.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname]) // remonte en haut à chaque page
  return (
    <>
      <Lights />
      <Snow />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}
