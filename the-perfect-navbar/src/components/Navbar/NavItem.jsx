import React from 'react'
import SubMenu from './SubMenu'

function NavItem({ item, isOpen = false, onToggle }) {
  if (item.children) {
    return (
      <div className="nav-item">
        <button type="button" onClick={onToggle} aria-expanded={isOpen}>
          {item.label}
        </button>
        {isOpen ? <SubMenu items={item.children} /> : null}
      </div>
    )
  }

  return (
    <a className="nav-link" href={item.href}>
      {item.label}
    </a>
  )
}

export default NavItem
