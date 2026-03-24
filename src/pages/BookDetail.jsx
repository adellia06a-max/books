import { useParams, Link } from 'react-router-dom'
import { FaStar, FaArrowLeft, FaShoppingCart, FaHeart, FaBook } from 'react-icons/fa'
import { booksData } from '../data/books'
import './BookDetail.css'

function BookDetail() {
  const { id } = useParams()
  const book = booksData.find(b => b.id === parseInt(id))

  if (!book) {
    return (
      <div className="book-detail">
        <div className="not-found">
          <h2>Книга не найдена</h2>
          <Link to="/books" className="btn btn-primary">← В библиотеку</Link>
        </div>
      </div>
    )
  }

  const relatedBooks = booksData.filter(
    b => b.category === book.category && b.id !== book.id
  ).slice(0, 3)

  return (
    <div className="book-detail">
      <Link to="/books" className="back-link">
        <FaArrowLeft /> Назад в библиотеку
      </Link>

      <div className="detail-container">
        <div className="book-image-section">
          <img src={book.image} alt={book.title} className="detail-image" />
          <div className="book-badge">{book.category}</div>
        </div>

        <div className="book-info-section">
          <h1 className="detail-title">{book.title}</h1>
          
          <p className="detail-author">
            <strong>Автор:</strong> {book.author}
          </p>

          <div className="detail-rating">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.floor(book.rating) ? 'star filled' : 'star'}
              />
            ))}
            <span>{book.rating} / 5.0</span>
          </div>

          <div className="detail-meta">
            <div className="meta-item">
              <strong>Год издания:</strong> {book.year}
            </div>
            <div className="meta-item">
              <strong>Страниц:</strong> {book.pages}
            </div>
          </div>

          <p className="detail-description">
            {book.fullDescription}
          </p>

          <div className="detail-price">
            <span className="price-label">Цена:</span>
            <span className="price">${book.price.toFixed(2)}</span>
          </div>

          <div className="detail-actions">
            <button className="btn btn-primary btn-lg">
              <FaShoppingCart /> Добавить в корзину
            </button>
            <button className="btn btn-secondary btn-lg">
              <FaHeart /> В избранное
            </button>
          </div>

          <div className="book-details-extra">
            <div className="detail-item">
              <FaBook className="detail-icon" />
              <div>
                <h4>Электронная версия</h4>
                <p>Доступна для чтения онлайн</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="related-books">
          <h2>Похожие книги из категории "{book.category}"</h2>
          <div className="related-grid">
            {relatedBooks.map(relatedBook => (
              <Link key={relatedBook.id} to={`/book/${relatedBook.id}`} className="related-card">
                <img src={relatedBook.image} alt={relatedBook.title} />
                <h4>{relatedBook.title}</h4>
                <p>{relatedBook.author}</p>
                <div className="related-price">${relatedBook.price.toFixed(2)}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default BookDetail
