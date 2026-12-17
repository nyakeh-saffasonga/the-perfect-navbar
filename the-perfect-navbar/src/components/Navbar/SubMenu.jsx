import React from 'react'

export const SubMenu = ({ items = []}) => {

  return (
    <div className="submenu">
      {items.map((item) => {
        return <a key={item.id} href={item.href}>{item.label}</a>
      })}
    </div>
  )
}

export default SubMenu
