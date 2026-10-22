import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StructuredData from '../StructuredData'
import styles from './NewsPreview.module.css'

const SITE_URL = 'https://razbor-vykup.ru'
const PREVIEW_COUNT = 3
const EXCERPT_LENGTH = 120

const getExcerpt = (item) => {
  const text = (item.metaDescription || (item.content || '').replace(/<[^>]*>/g, ' '))
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= EXCERPT_LENGTH) return text
  const cut = text.slice(0, EXCERPT_LENGTH)
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 1)).replace(/[\s,.;:—-]+$/, '') + '…'
}

function NewsPreview() {
  const [news, setNews] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        if (!data.success || !Array.isArray(data.data)) throw new Error('bad response')
        const latest = [...data.data]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, PREVIEW_COUNT)
        setNews(latest)
      })
      .catch(() => setFailed(true))
  }, [])

  if (failed || (news && news.length === 0)) return null

  if (!news) {
    return (
      <section className={styles.section} aria-hidden="true">
        <div className={styles.container}>
          <div className={styles.skeletonTitle} />
          <div className={styles.grid}>
            {Array.from({ length: PREVIEW_COUNT }).map((_, i) => (
              <div key={i} className={styles.skeletonCard} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: news.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/news/${item.id}`,
      name: item.title,
    })),
  }

  return (
    <section className={styles.section}>
      <StructuredData data={itemList} />
      <div className={styles.container}>
        <h2 className={styles.title}>Читайте наши новости</h2>
        <p className={styles.subtitle}>Статьи про б/у запчасти, ремонт и обслуживание авто</p>
        <div className={styles.grid}>
          {news.map(item => {
            const imgMatch = item.content?.match(/<img[^>]+src="([^">]+)"/)
            const image = imgMatch ? imgMatch[1] : null
            return (
              <article key={item.id} className={styles.card}>
                <Link to={`/news/${item.id}`} className={styles.cardLink}>
                  {image && (
                    <div className={styles.image}>
                      <img src={image} alt={item.title} loading="lazy" width="400" height="200" />
                    </div>
                  )}
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <time className={styles.date} dateTime={item.createdAt}>{item.date}</time>
                    <p className={styles.excerpt}>{getExcerpt(item)}</p>
                    <span className={styles.readMore}>Читать новость →</span>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
        <div className={styles.allWrap}>
          <Link to="/news" className={styles.allButton}>Читать все новости</Link>
        </div>
      </div>
    </section>
  )
}

export default NewsPreview
