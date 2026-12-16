import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar/Navbar.jsx'
import NavItem from './components/Navbar/NavItem.jsx'
// import SubMenu from './components/Navbar/SubMenu.jsx'

function App() {
  return (
    <main>
      <Navbar />
      ------
      <NavItem 
        itemType = "link"
        link = "https://google.com"
        linkText = "Google" 
      />
    </main>
  )
}

export default App
