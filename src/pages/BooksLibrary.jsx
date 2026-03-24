import { useState } from 'react'
import { FaFilter, FaSearch } from 'react-icons/fa'
import BookCard from '../components/BookCard'
import { booksData } from '../data/books'
import './BooksLibrary.css'

function BooksLibrary() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [sortBy, setSortBy] = useState('popular')

  const categories = ['Все', 'Классика', 'Фантастика', 'Антиутопия', 'Научная фантастика', 'Приключения']

  // Фильтрация и поиск
  let filteredBooks = booksData.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Все' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Сортировка
  if (sortBy === 'price-low') {
    filteredBooks.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filteredBooks.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'rating') {
    filteredBooks.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="books-library">
      <div className="library-header">
        <h1>Библиотека книг</h1>
        <p>Исследуйте нашу огромную коллекцию</p>
      </div>

      <div className="library-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="filter-section">
            <h3><FaFilter /> Категории</h3>
            <div className="category-filter">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Сортировка</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="popular">Популярные</option>
              <option value="price-low">Цена: от низкой к высокой</option>
              <option value="price-high">Цена: от высокой к низкой</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <div className="books-content">
          {/* Search Bar */}
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Поиск по названию или автору..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Books Grid */}
          {filteredBooks.length > 0 ? (
            <div className="books-grid">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>Книги не найдены. Попробуйте изменить параметры поиска.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BooksLibrary
