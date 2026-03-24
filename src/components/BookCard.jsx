import { Link } from 'react-router-dom'
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa'
import './BookCard.css'

function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-image">
        <img src={book.image} alt={book.title} />
        <div className="book-overlay">
          <Link to={`/book/${book.id}`} className="btn-view">
            Подробнее
          </Link>
        </div>
      </div>

      <div className="book-info">
        <div className="book-category">{book.category}</div>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">Автор: {book.author}</p>

        <div className="book-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < Math.floor(book.rating) ? 'star filled' : 'star'}
            />
          ))}
          <span className="rating-text">({book.rating})</span>
        </div>

        <p className="book-description">{book.description}</p>

        <div className="book-footer">
          <span className="book-price">${book.price.toFixed(2)}</span>
          <div className="book-actions">
            <button className="btn-icon" title="В избранное">
              <FaHeart />
            </button>
            <button className="btn-icon" title="В корзину">
              <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookCard
