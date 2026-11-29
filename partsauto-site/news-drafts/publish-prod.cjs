// Публикация черновика на прод: POST (основные поля) + PUT (checklist, faq, metaDescription).
const fs = require('fs')
const path = require('path')
const BASE = 'https://razbor-vykup.ru'
const draft = JSON.parse(fs.readFileSync(path.join(__dirname, 'utilizaciya-avtomobilya.json'), 'utf8'))

async function main() {
  const existing = await (await fetch(`${BASE}/api/news`)).json()
  const list = existing.data || existing
  if (list.some((n) => n.title === draft.title)) throw new Error('already on prod')

  const created = await (
    await fetch(`${BASE}/api/news`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: draft.title, date: draft.date, content: draft.content })
    })
  ).json()
  const id = created.data.id
  console.log('created', id)

  const updated = await (
    await fetch(`${BASE}/api/news/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        link: `/news/${id}`,
        metaDescription: draft.metaDescription,
        checklist: draft.checklist,
        faq: draft.faq
      })
    })
  ).json()
  console.log('updated', updated.success, Object.keys(updated.data).join(','))
  fs.writeFileSync(path.join(__dirname, 'prod-id.txt'), String(id))
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
