import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const COUNTER_ID = 109135098
const TITLE_WAIT_MS = 1500

// Сайт — SPA: Метрика сама видит только загрузку страницы.
// На каждую смену маршрута отправляем просмотр вручную (смена query-параметров фильтров не считается).
// Заголовок обновляет Helmet уже после смены маршрута, поэтому ждём смены <title> (но не дольше TITLE_WAIT_MS).
function MetrikaTracker() {
  const { pathname } = useLocation()
  const prevUrl = useRef(window.location.href)
  const prevTitle = useRef(document.title)
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    const referrer = prevUrl.current
    let sent = false
    let observer
    let timer

    const send = () => {
      if (sent) return
      sent = true
      if (observer) observer.disconnect()
      clearTimeout(timer)
      const url = window.location.href
      if (typeof window.ym === 'function') {
        window.ym(COUNTER_ID, 'hit', url, { title: document.title, referer: referrer })
      }
      prevUrl.current = url
      prevTitle.current = document.title
    }

    const titleEl = document.querySelector('title')
    if (titleEl && typeof MutationObserver === 'function') {
      observer = new MutationObserver(() => {
        if (document.title !== prevTitle.current) send()
      })
      observer.observe(titleEl, { childList: true, characterData: true, subtree: true })
    }
    timer = setTimeout(send, TITLE_WAIT_MS)

    return () => {
      if (!sent) {
        if (observer) observer.disconnect()
        clearTimeout(timer)
      }
    }
  }, [pathname])

  return null
}

export default MetrikaTracker
