import { Link } from 'react-router-dom'
import { FaBook } from 'react-icons/fa6'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <FaBook className="logo-icon" />
          <span>BookWorld</span>
        </Link>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link">Главная</Link>
          <Link to="/books" className="nav-link">Библиотека</Link>
          <Link to="/about" className="nav-link">О нас</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
