import { useState } from 'react'
import styles from './NewsDecision.module.css'

function NewsDecision({ title = 'Чинить или менять?', questions, results }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  if (!Array.isArray(questions) || questions.length === 0 || !Array.isArray(results) || results.length === 0) return null

  const total = questions.length
  const current = questions[step]

  const handleSelect = (index) => {
    if (selected !== null) return
    setSelected(index)
  }

  const handleNext = () => {
    const nextScore = score + current.options[selected].points
    setScore(nextScore)
    if (step + 1 < total) {
      setStep((s) => s + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setStep(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  const verdict = results.find((r) => score <= r.max) || results[results.length - 1]

  return (
    <div className={styles.decision}>
      <h2 className={styles.title}>{title}</h2>

      {!finished ? (
        <>
          <div className={styles.progress}>Вопрос {step + 1} из {total}</div>
          <p className={styles.question}>{current.question}</p>

          <div className={styles.options}>
            {current.options.map((option, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.option} ${selected === index ? styles.optionSelected : ''}`}
                onClick={() => handleSelect(index)}
              >
                {option.label}
              </button>
            ))}
          </div>

          {selected !== null && (
            <button type="button" className={styles.nextButton} onClick={handleNext}>
              {step + 1 < total ? 'Дальше' : 'Показать вывод'}
            </button>
          )}
        </>
      ) : (
        <div className={styles.result}>
          <div className={styles.verdictTitle}>{verdict.title}</div>
          <p className={styles.verdictText}>{verdict.text}</p>
          <button type="button" className={styles.nextButton} onClick={handleRestart}>
            Пройти заново
          </button>
        </div>
      )}
    </div>
  )
}

export default NewsDecision
