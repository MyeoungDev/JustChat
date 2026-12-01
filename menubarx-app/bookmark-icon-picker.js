(() => {
  const choices = ['🌐', '🔍', '▶️', '✉️', '💬', '🛒', '📚', '🎵', '🎬', '📰', '💻', '☁️', '📅', '🗺️', '🔒', '🧠', '💼', '🏠', '❤️', '⭐', '📷', '🎮', '🎨', '✨']

  window.createBookmarkIconPicker = (container, input) => {
    const buttons = choices.map((icon) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'bookmark-icon-choice'
      button.textContent = icon
      button.title = `Use ${icon}`
      button.setAttribute('aria-label', `Use ${icon}`)
      button.addEventListener('click', () => {
        input.value = icon
        input.dispatchEvent(new Event('input', { bubbles: true }))
      })
      container.append(button)
      return [icon, button]
    })
    const update = () => {
      for (const [icon, button] of buttons) button.setAttribute('aria-pressed', String(input.value === icon))
    }
    input.addEventListener('input', update)
    update()
    return { update }
  }
})()
