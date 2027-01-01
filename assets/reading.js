// Preserve section URLs, including individual cases inside a closed report.
const article = document.querySelector("main[data-page]")
function showDestination() {
  const hash = location.hash.slice(1)
  const target = document.getElementById(hash)
  if (!target || !article.contains(target)) return
  const chapter = target.querySelector(":scope > details.chapter")
  if (chapter) chapter.open = true
  const parent = target.closest('details')
  if (parent) parent.open = true
  if (target.id.startsWith('case-')) {
    const details = target.querySelector('details')
    if (details) details.open = true
  }
  target.scrollIntoView()
}
window.addEventListener('hashchange', showDestination)
window.addEventListener('load', showDestination)
article.querySelectorAll('.chapters a').forEach(link => link.addEventListener('click', () => {
  if (link.hash === location.hash) requestAnimationFrame(showDestination)
}))
for (const table of article.querySelectorAll('table')) {
  const columns = Array.from(table.tHead?.rows[0]?.cells ?? [], cell => cell.textContent.trim())
  const records = Array.from(table.tBodies[0]?.rows ?? [])
  if (columns.length < 3 || !records.length || records.some(row => row.cells.length !== columns.length)) continue
  table.classList.add("records")
  for (const row of records) Array.from(row.cells).forEach((cell, index) => cell.dataset.column = columns[index])
}
