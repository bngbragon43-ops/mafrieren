import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Snow from './Snow.jsx'
import Lights from './Lights.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    document.documentElement.style.removeProperty('scroll-behavior')
  }, [pathname])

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