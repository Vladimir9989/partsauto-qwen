import { useState } from 'react'
import styles from './NewsMessageBuilder.module.css'

// Конструктор сообщения: читатель отвечает на вопросы и получает готовый текст
// для мессенджера плюс список фотографий, которые нужно приложить.
// questions: [{ label, options: [{ label, text, photos?: [] }] }]
// intro — первая строка сообщения, photos — фото, нужные всегда,
// note — пояснение под результатом, links — [{ href, label }] (телефон, мессенджеры).
function NewsMessageBuilder({ title = 'Соберите сообщение', intro, questions, photos = [], note, links = [] }) {
  const [answers, setAnswers] = useState({})
  const [copied, setCopied] = useState(false)

  if (!Array.isArray(questions) || questions.length === 0) return null

  const chosen = questions
    .map((q, qi) => (answers[qi] !== undefined ? q.options[answers[qi]] : null))
    .filter(Boolean)
  const answeredCount = chosen.length
  const complete = answeredCount === questions.length

  const message = [intro, ...chosen.map((o) => o.text)].filter(Boolean).join('\n')
  const photoList = [...photos]
  chosen.forEach((o) => (o.photos || []).forEach((p) => { if (!photoList.includes(p)) photoList.push(p) }))

  const pick = (qi, oi) => {
    setAnswers((prev) => ({ ...prev, [qi]: oi }))
    setCopied(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      const area = document.createElement('textarea')
      area.value = message
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
  }

  return (
    <div className={styles.builder}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.progress}>Отвечено: {answeredCount} из {questions.length}</div>

      <div className={styles.questions}>
        {questions.map((q, qi) => (
          <fieldset key={qi} className={styles.question}>
            <legend className={styles.legend}>{q.label}</legend>
            <div className={styles.options}>
              {q.options.map((o, oi) => {
                const active = answers[qi] === oi
                return (
                  <button
                    key={oi}
                    type="button"
                    aria-pressed={active}
                    className={`${styles.option} ${active ? styles.optionActive : ''}`}
                    onClick={() => pick(qi, oi)}
                  >
                    {o.label}
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {answeredCount > 0 && (
        <div className={styles.result}>
          <div className={styles.resultTitle}>Ваше сообщение</div>
          <pre className={styles.message}>{message}</pre>
          {!complete && <p className={styles.muted}>Ответьте на остальные вопросы, чтобы описание было полным.</p>}

          {photoList.length > 0 && (
            <>
              <div className={styles.resultTitle}>Приложите фото</div>
              <ul className={styles.photos}>
                {photoList.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </>
          )}

          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={copy}>
              {copied ? 'Скопировано' : 'Скопировать текст'}
            </button>
            {links.map((l) => (
              <a
                key={l.href}
                className={styles.secondary}
                href={l.href}
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.label}
              </a>
            ))}
            <button type="button" className={styles.reset} onClick={() => { setAnswers({}); setCopied(false) }}>
              Сбросить
            </button>
          </div>
          {note && <p className={styles.note}>{note}</p>}
        </div>
      )}
    </div>
  )
}

export default NewsMessageBuilder
