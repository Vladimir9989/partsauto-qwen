import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

function NotFoundPage() {
  return (
    <>
      <SEO
        title="Страница не найдена"
        description="Такой страницы нет. Перейдите на главную или в каталог б/у запчастей."
        noindex={true}
      />
      <div style={{ maxWidth: 700, margin: '80px auto', padding: '0 20px', textAlign: 'center', color: 'var(--text-primary)' }}>
        <h1>Страница не найдена</h1>
        <p>Возможно, адрес изменился или страница удалена.</p>
        <p>
          <Link to="/">На главную</Link> · <Link to="/catalog">Каталог запчастей</Link>
        </p>
      </div>
    </>
  )
}

export default NotFoundPage
