import React from 'react'
import SubMenu from './SubMenu'

function NavItem({ item }) {
  if (item.children) {
    return (
      <div className="nav-item">
        <button type="button">{item.label}</button>
        <SubMenu items={item.children} />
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
