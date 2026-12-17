import './index.css'
import Navbar from './components/Navbar/Navbar.jsx'
import mainMenu from './data.js'
import testerMenu from './secondNavbar.js'

function App() {
  return (
    <main>
      <Navbar 
        brand="My Site"
        side = 'top'  
        items={mainMenu} 
      />
      <Navbar 
        brand="Test Site"
        side = 'bottom'  
        items={testerMenu} 
      />
      
    </main>
  )
}

export default App
