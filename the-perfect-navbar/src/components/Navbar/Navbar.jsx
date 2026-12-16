import React from 'react'
import SubMenu from './SubMenu'

const mainMenu = [
  { id: "home", label: "Home", href: "#home" },
  {
    id: "classes",
    label: "Classes",
    children: [
      { id: "web", label: "Web Dev", href: "#web" },
      { id: "ai", label: "AI Foundations", href: "#ai" }
    ]
  },
  { id: "contact", label: "Contact", href: "#contact" }
] 

const Navbar = (items) => {

  return (
    <div className='navbar'>
      <div className='brand'>thing1</div>
      <div className='items'>{items.map((item => {
        if (item.keys(user).length
      }))}</div>
    </div>
  )
}


export default Navbar