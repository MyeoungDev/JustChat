const api = window.bookmarkPopup
const site = document.querySelector('#site')
const nameInput = document.querySelector('#name')
const iconInput = document.querySelector('#icon')
const iconToggle = document.querySelector('#icon-toggle')
const iconPickerRoot = document.querySelector('#icon-picker')
const folderInput = document.querySelector('#folder')
const folders = document.querySelector('#folders')
const folderPicker = document.querySelector('.bookmark-folder-picker')
const folderGroups = document.querySelector('#folder-groups')
const error = document.querySelector('#error')
const form = document.querySelector('#form')
const iconPicker = window.createBookmarkIconPicker(iconPickerRoot, iconInput)

function resizePopup() {
  requestAnimationFrame(() => api.resize(document.querySelector('.bookmark-popover').scrollHeight + 2))
}

function setIconPickerOpen(open) {
  iconPickerRoot.hidden = !open
  iconToggle.setAttribute('aria-expanded', String(open))
  if (open) iconPickerRoot.querySelector('.bookmark-emoji-search').focus()
  resizePopup()
}

function renderFolderGroups(groups = []) {
  folderGroups.replaceChildren()
  folderPicker.hidden = groups.length === 0
  for (const group of groups) {
    const section = document.createElement('section')
    section.className = 'bookmark-folder-group'
    const button = document.createElement('button')
    button.className = 'bookmark-folder-choice'
    button.type = 'button'
    button.setAttribute('aria-label', `Choose folder ${group.name}`)
    const name = document.createElement('strong')
    name.textContent = `📁 ${group.name}`
    const count = document.createElement('span')
    count.textContent = String(group.items.length)
    button.append(name, count)
    button.addEventListener('click', () => {
      folderInput.value = group.name
      folderInput.focus()
      folderPicker.hidden = true
      resizePopup()
    })
    const list = document.createElement('ul')
    for (const item of group.items) {
      const row = document.createElement('li')
      row.textContent = item.title
      list.append(row)
    }
    section.append(button, list)
    folderGroups.append(section)
  }
}

api.onState((state) => {
  site.textContent = state.site
  nameInput.value = state.bookmark.title
  iconInput.value = state.bookmark.icon || '🌐'
  iconToggle.textContent = iconInput.value
  folderInput.value = state.bookmark.folder || ''
  folders.replaceChildren(...state.folderGroups.map((group) => new Option(group.name, group.name)))
  renderFolderGroups(state.folderGroups)
  error.hidden = true
  setIconPickerOpen(false)
  nameInput.focus()
  if (state.added) nameInput.select()
  iconPicker.update()
  resizePopup()
})

iconToggle.addEventListener('click', () => setIconPickerOpen(iconPickerRoot.hidden))
iconPickerRoot.addEventListener('bookmark-icon-selected', (event) => {
  iconToggle.textContent = event.detail.emoji
  setIconPickerOpen(false)
  iconToggle.focus()
})
folderInput.addEventListener('focus', () => { folderPicker.hidden = false; resizePopup() })
folderInput.addEventListener('input', () => {
  const query = folderInput.value.trim().toLocaleLowerCase()
  for (const group of folderGroups.children) group.hidden = !group.querySelector('strong').textContent.toLocaleLowerCase().includes(query)
  folderPicker.hidden = folderGroups.children.length === 0 || (query && [...folderGroups.children].every((group) => group.hidden))
  resizePopup()
})
document.addEventListener('pointerdown', (event) => {
  if (!folderPicker.contains(event.target) && event.target !== folderInput && !folderPicker.hidden) { folderPicker.hidden = true; resizePopup() }
})

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  const result = await api.save({ title: nameInput.value, icon: iconInput.value, folder: folderInput.value })
  if (result?.error) {
    error.textContent = result.error
    error.hidden = false
    return
  }
  await api.close()
})

document.querySelector('#remove').addEventListener('click', async () => {
  await api.remove()
  await api.close()
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  event.preventDefault()
  if (!iconPickerRoot.hidden) { setIconPickerOpen(false); iconToggle.focus(); return }
  if (!folderPicker.hidden) { folderPicker.hidden = true; resizePopup(); return }
  void api.close()
})
