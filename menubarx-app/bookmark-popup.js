const api = window.bookmarkPopup
const title = document.querySelector('#title')
const site = document.querySelector('#site')
const nameInput = document.querySelector('#name')
const iconInput = document.querySelector('#icon')
const folderInput = document.querySelector('#folder')
const folders = document.querySelector('#folders')
const error = document.querySelector('#error')
const iconPicker = window.createBookmarkIconPicker(document.querySelector('#icon-choices'), iconInput)

api.onState((state) => {
  title.textContent = state.added ? 'Bookmark added' : 'Edit bookmark'
  site.textContent = state.site
  nameInput.value = state.bookmark.title
  iconInput.value = state.bookmark.icon
  folderInput.value = state.bookmark.folder || ''
  folders.replaceChildren(...state.folders.map((folder) => new Option(folder, folder)))
  error.hidden = true
  nameInput.focus()
  if (state.added) nameInput.select()
  iconPicker.update()
})

document.querySelector('#form').addEventListener('submit', async (event) => {
  event.preventDefault()
  const result = await api.save({ title: nameInput.value, icon: iconInput.value, folder: folderInput.value })
  if (result?.error) {
    error.textContent = result.error
    error.hidden = false
  }
})

document.querySelector('#remove').addEventListener('click', () => { void api.remove() })
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') { event.preventDefault(); void api.close() }
})
