import { Link } from 'react-router-dom'
import { FaArrowRight, FaSearch, FaUser, FaGlobe } from 'react-icons/fa'
import { booksData } from '../data/books'
import BookCard from '../components/BookCard'
import './Home.css'

function Home() {
  const featuredBooks = booksData.slice(0, 4)

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Добро пожаловать в BookWorld</h1>
          <p>Откройте для себя мир литературы и расширьте свои горизонты</p>
          <Link to="/books" className="btn btn-primary">
            Начать исследование <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-container">
          <div className="feature">
            <FaSearch className="feature-icon" />
            <h3>Легкий поиск</h3>
            <p>Найдите нужную книгу среди тысяч вариантов</p>
          </div>
          <div className="feature">
            <FaUser className="feature-icon" />
            <h3>Личный кабинет</h3>
            <p>Управляйте своей библиотекой и закладками</p>
          </div>
          <div className="feature">
            <FaGlobe className="feature-icon" />
            <h3>Мировая коллекция</h3>
            <p>Книги со всего мира на одной платформе</p>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="featured-books">
        <div className="section-header">
          <h2>Популярные книги</h2>
          <Link to="/books" className="view-all">Все книги →</Link>
        </div>
        <div className="books-grid">
          {featuredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Готовы начать читать?</h2>
          <p>Присоединяйтесь к нашему сообществу читателей сегодня</p>
          <button className="btn btn-primary btn-large">
            Создать аккаунт
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home
