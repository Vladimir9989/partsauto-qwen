import { useState } from 'react'
import styles from './NewsChecklist.module.css'

// Интерактивный чек-лист: отмечаем выполненные пункты, видим прогресс и вердикт.
// items: [{ text, hint }], results: [{ min, title, text }] (min — доля выполненного от 0 до 1)
function NewsChecklist({ title = 'Чек-лист', items, results = [] }) {
  const [checked, setChecked] = useState([])

  if (!Array.isArray(items) || items.length === 0) return null

  const total = items.length
  const done = checked.length
  const percent = Math.round((done / total) * 100)

  const toggle = (index) => {
    setChecked((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  const verdict = [...results]
    .sort((a, b) => b.min - a.min)
    .find((r) => done / total >= r.min)

  return (
    <div className={styles.checklist}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.progressRow}>
        <span>Готово: {done} из {total}</span>
        <span>{percent}%</span>
      </div>
      <div className={styles.bar} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.barFill} style={{ width: `${percent}%` }} />
      </div>

      <ul className={styles.list}>
        {items.map((item, index) => {
          const isChecked = checked.includes(index)
          return (
            <li key={index} className={`${styles.item} ${isChecked ? styles.itemChecked : ''}`}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  className={styles.input}
                  checked={isChecked}
                  onChange={() => toggle(index)}
                />
                <span className={styles.box} aria-hidden="true">{isChecked ? '✓' : ''}</span>
                <span className={styles.text}>
                  <span className={styles.itemTitle}>{item.text}</span>
                  {item.hint && <span className={styles.hint}>{item.hint}</span>}
                </span>
              </label>
            </li>
          )
        })}
      </ul>

      {verdict && (
        <div className={styles.verdict}>
          <div className={styles.verdictTitle}>{verdict.title}</div>
          <p className={styles.verdictText}>{verdict.text}</p>
        </div>
      )}

      {done > 0 && (
        <button type="button" className={styles.reset} onClick={() => setChecked([])}>
          Сбросить
        </button>
      )}
    </div>
  )
}

export default NewsChecklist
