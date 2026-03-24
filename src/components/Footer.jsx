import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>О BookWorld</h4>
          <p>Самая большая коллекция книг и историй со всего мира</p>
        </div>

        <div className="footer-section">
          <h4>Быстрая ссылка</h4>
          <ul>
            <li><a href="#home">Главная</a></li>
            <li><a href="#books">Книги</a></li>
            <li><a href="#about">О нас</a></li>
            <li><a href="#contact">Контакты</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Свяжитесь с нами</h4>
          <p>Email: info@bookworld.ru</p>
          <p>Тел: +7 (999) 123-45-67</p>
        </div>

        <div className="footer-section">
          <h4>Следите за нами</h4>
          <div className="social-icons">
            <a href="#facebook" className="social-icon"><FaFacebookF /></a>
            <a href="#twitter" className="social-icon"><FaTwitter /></a>
            <a href="#instagram" className="social-icon"><FaInstagram /></a>
            <a href="#linkedin" className="social-icon"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} BookWorld. Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer
