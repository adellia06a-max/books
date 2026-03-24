import { FaUsers, FaAward, FaGlobeAmericas, FaHeart } from 'react-icons/fa'
import './About.css'

function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <h1>О BookWorld</h1>
        <p>Ваш путешественник в мир литературы и знаний</p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Кто мы?</h2>
          <p>
            BookWorld - это современная платформа, посвященная миру книг и литературы. 
            Мы верим, что чтение обогащает жизнь, расширяет горизонты и открывает новые возможности. 
            Наша миссия - сделать книги доступными для всех.
          </p>
        </div>

        <div className="about-section">
          <h2>Наша миссия</h2>
          <p>
            Мы стремимся создать самую удобную и инновационную платформу для поиска, 
            покупки и чтения книг. Мы работаем с авторами, издателями и читателями 
            со всего мира, чтобы обеспечить качественный контент и нежаданный опыт.
          </p>
        </div>

        <div className="stats">
          <div className="stat-item">
            <FaUsers className="stat-icon" />
            <h3>50K+</h3>
            <p>Активных читателей</p>
          </div>
          <div className="stat-item">
            <FaAward className="stat-icon" />
            <h3>100K+</h3>
            <p>Книг в коллекции</p>
          </div>
          <div className="stat-item">
            <FaGlobeAmericas className="stat-icon" />
            <h3>150+</h3>
            <p>Стран обслужено</p>
          </div>
          <div className="stat-item">
            <FaHeart className="stat-icon" />
            <h3>1M+</h3>
            <p>Прочитано книг</p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <h2>Наши ценности</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Качество</h3>
            <p>Мы тщательно отбираем каждую книгу в нашу коллекцию</p>
          </div>
          <div className="value-card">
            <h3>Доступность</h3>
            <p>Книги должны быть доступны для каждого, независимо от возраста</p>
          </div>
          <div className="value-card">
            <h3>Инновация</h3>
            <p>Мы используем новейшие технологии для улучшения опыта</p>
          </div>
          <div className="value-card">
            <h3>Сообщество</h3>
            <p>Мы объединяем читателей со всего мира</p>
          </div>
        </div>
      </section>

      <section className="about-team">
        <h2>Наша команда</h2>
        <p>Команда опытных профессионалов, увлеченных миром литературы</p>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-avatar"></div>
            <h4>Иван Петров</h4>
            <p>Генеральный директор</p>
          </div>
          <div className="team-member">
            <div className="member-avatar"></div>
            <h4>Мария Соколова</h4>
            <p>Главный редактор</p>
          </div>
          <div className="team-member">
            <div className="member-avatar"></div>
            <h4>Александр Козлов</h4>
            <p>Технический директор</p>
          </div>
          <div className="team-member">
            <div className="member-avatar"></div>
            <h4>Елена Морозова</h4>
            <p>Директор по маркетингу</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
