import { useState, useMemo } from 'react'
import styles from './NewsMatchGame.module.css'

function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function NewsMatchGame({ title = 'Собери пары', pairs }) {
  const items = useMemo(() => {
    if (!Array.isArray(pairs)) return null
    return pairs.map((p, index) => ({ id: index, term: p.term, definition: p.definition }))
  }, [pairs])

  const leftItems = useMemo(() => (items ? shuffle(items) : []), [items])
  const rightItems = useMemo(() => (items ? shuffle(items) : []), [items])

  const [selectedLeft, setSelectedLeft] = useState(null)
  const [selectedRight, setSelectedRight] = useState(null)
  const [matched, setMatched] = useState(new Set())
  const [wrongPair, setWrongPair] = useState(null)
  const [attempts, setAttempts] = useState(0)

  if (!items || items.length === 0) return null

  const total = items.length
  const finished = matched.size === total

  const tryMatch = (leftId, rightId) => {
    if (leftId === rightId) {
      setMatched((prev) => new Set(prev).add(leftId))
      setSelectedLeft(null)
      setSelectedRight(null)
    } else {
      setAttempts((a) => a + 1)
      setWrongPair({ leftId, rightId })
      setTimeout(() => {
        setWrongPair(null)
        setSelectedLeft(null)
        setSelectedRight(null)
      }, 500)
    }
  }

  const handleLeftClick = (id) => {
    if (matched.has(id) || wrongPair) return
    if (selectedRight !== null) {
      tryMatch(id, selectedRight)
    } else {
      setSelectedLeft(id)
    }
  }

  const handleRightClick = (id) => {
    if (matched.has(id) || wrongPair) return
    if (selectedLeft !== null) {
      tryMatch(selectedLeft, id)
    } else {
      setSelectedRight(id)
    }
  }

  const handleRestart = () => {
    setSelectedLeft(null)
    setSelectedRight(null)
    setMatched(new Set())
    setWrongPair(null)
    setAttempts(0)
  }

  const cardClass = (id, side) => {
    const isSelected = side === 'left' ? selectedLeft === id : selectedRight === id
    const isWrong = wrongPair && (side === 'left' ? wrongPair.leftId === id : wrongPair.rightId === id)
    let className = styles.card
    if (matched.has(id)) className = `${styles.card} ${styles.cardMatched}`
    else if (isWrong) className = `${styles.card} ${styles.cardWrong}`
    else if (isSelected) className = `${styles.card} ${styles.cardSelected}`
    return className
  }

  return (
    <div className={styles.game}>
      <h2 className={styles.gameTitle}>{title}</h2>

      {!finished ? (
        <>
          <p className={styles.hint}>Найдите пару: кликните термин слева, затем подходящее описание справа.</p>
          <div className={styles.columns}>
            <div className={styles.column}>
              {leftItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cardClass(item.id, 'left')}
                  onClick={() => handleLeftClick(item.id)}
                  disabled={matched.has(item.id)}
                >
                  {item.term}
                </button>
              ))}
            </div>
            <div className={styles.column}>
              {rightItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cardClass(item.id, 'right')}
                  onClick={() => handleRightClick(item.id)}
                  disabled={matched.has(item.id)}
                >
                  {item.definition}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.progress}>Найдено пар: {matched.size} из {total} · Попыток: {attempts}</div>
        </>
      ) : (
        <div className={styles.result}>
          <div className={styles.resultScore}>Все пары найдены!</div>
          <p className={styles.resultText}>Понадобилось попыток: {attempts + total}</p>
          <button type="button" className={styles.nextButton} onClick={handleRestart}>
            Сыграть ещё раз
          </button>
        </div>
      )}
    </div>
  )
}

export default NewsMatchGame
