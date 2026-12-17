import './index.css'
import Navbar from './components/Navbar/Navbar.jsx'
import mainMenu from './data.js'

function App() {
  return (
    <main>
      <Navbar 
        brand="My Site"
        side = 'top'  
        items={mainMenu} 
      />
      <Navbar 
        brand="My Site"
        side = 'left'  
        items={mainMenu} 
      />
      
    </main>
  )
}

export default App
