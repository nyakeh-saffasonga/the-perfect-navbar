import React, { useState, useEffect, useRef } from 'react'
import NavItem from './NavItem'

const Navbar = ({ brand = 'My Site', items = [], side = 'top', color = ['#1a1a1a', '#ffffff'] }) => {
  const [activeMenu, setActiveMenu] = useState(null)
  const navRef = useRef(null)

  const toggleMenu = (id) => {
    if (activeMenu === id) {
      setActiveMenu(null)
    } else {
      setActiveMenu(id)
    }
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null) // closes whatever menu is open
      }
    }

    const onOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onOutsideClick)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onOutsideClick)
    }
  }, [])

  return (
    <nav
      ref={navRef}
      className={`navbar navbar-${side}`}
      style={{ backgroundColor: color[0], color: color[1] }}
    >
      <div className="brand">{brand}</div>
      <div className="items">
        {items.map((item) => {
          return (
            <NavItem
              key = {item.id}
              item = {item}
              isOpen = {activeMenu === item.id}
              onToggle = {() => toggleMenu(item.id)}
            />
          )
        })}
      </div>
    </nav>
  )
}

export default Navbar
