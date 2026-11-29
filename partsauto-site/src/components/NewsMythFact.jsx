import { useState } from 'react'
import styles from './NewsMythFact.module.css'

function NewsMythFact({ title = 'Миф или факт?', cards }) {
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)

  if (!Array.isArray(cards) || cards.length === 0) return null

  const total = cards.length
  const current = cards[step]

  const handleAnswer = (value) => {
    if (answer !== null) return
    setAnswer(value)
    if (value === current.answer) setCorrect((c) => c + 1)
  }

  const handleNext = () => {
    if (step + 1 < total) {
      setStep((s) => s + 1)
      setAnswer(null)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setStep(0)
    setAnswer(null)
    setCorrect(0)
    setFinished(false)
  }

  const isRight = answer !== null && answer === current.answer

  return (
    <div className={styles.mythFact}>
      <h2 className={styles.title}>{title}</h2>

      {!finished ? (
        <>
          <div className={styles.progress}>Утверждение {step + 1} из {total}</div>
          <p className={styles.statement}>«{current.statement}»</p>

          <div className={styles.buttons}>
            <button
              type="button"
              className={`${styles.choice} ${answer === 'myth' ? styles.choiceSelected : ''}`}
              onClick={() => handleAnswer('myth')}
            >
              Миф
            </button>
            <button
              type="button"
              className={`${styles.choice} ${answer === 'fact' ? styles.choiceSelected : ''}`}
              onClick={() => handleAnswer('fact')}
            >
              Факт
            </button>
          </div>

          {answer !== null && (
            <div className={`${styles.explain} ${isRight ? styles.explainRight : styles.explainWrong}`}>
              <div className={styles.explainTitle}>
                {isRight ? 'Верно' : 'Не совсем'}: это {current.answer === 'myth' ? 'миф' : 'факт'}
              </div>
              <p className={styles.explainText}>{current.explanation}</p>
            </div>
          )}

          {answer !== null && (
            <button type="button" className={styles.nextButton} onClick={handleNext}>
              {step + 1 < total ? 'Дальше' : 'Показать результат'}
            </button>
          )}
        </>
      ) : (
        <div className={styles.result}>
          <div className={styles.score}>{correct} из {total}</div>
          <p className={styles.resultText}>
            {correct === total
              ? 'Отлично, вы разбираетесь в контрактных двигателях.'
              : correct >= Math.ceil(total / 2)
                ? 'Хороший результат. Перечитайте разделы, где ошиблись.'
                : 'Контрактные двигатели полны мифов. Перечитайте статью, она поможет.'}
          </p>
          <button type="button" className={styles.nextButton} onClick={handleRestart}>
            Пройти заново
          </button>
        </div>
      )}
    </div>
  )
}

export default NewsMythFact
