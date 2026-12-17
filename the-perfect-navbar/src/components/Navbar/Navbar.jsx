import React from 'react'
import NavItem from './NavItem'

const Navbar = ({ brand = 'My Site', items = [], side = 'top', color = ['#1a1a1a', '#ffffff'] }) => {
  return (
    <nav
      className={`navbar navbar-${side}`}
      style={{ backgroundColor: color[0], color: color[1] }}
    >
      <div className="brand">{brand}</div>
      <div className="items">
        {items.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </div>
    </nav>
  )
}

export default Navbar
