(() => {
  const groups = {
    All: '',
    Smileys: '😀 😃 😄 😁 😆 😅 😂 🙂 🙃 😉 😊 😍 🥰 😎 🤓 🥳 😴 😭 😡 🤔 🤗 🤫 🤩 😇 🤠',
    People: '👋 👍 👎 👏 🙌 🤝 🙏 💪 🧑‍💻 👩‍💻 🧑‍🎨 👨‍👩‍👧‍👦 👶 🧑 🎅 🧙 🦸',
    Nature: '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐸 🐵 🐔 🐧 🐦 🦄 🐝 🦋 🐢 🐬 🐳 🌷 🌹 🌻 🌱 🌲 🍀 🌈 ☀️ 🌙 ⭐ 🔥 🌊 ❄️',
    Food: '🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥑 🍅 🥕 🌽 🍕 🍔 🍟 🌮 🍣 🍜 🍰 🎂 🍩 ☕ 🧋 🍵 🍷 🍺',
    Travel: '🚗 🚕 🚌 🚎 🚲 🛵 🚆 🚄 ✈️ 🚀 🚁 🚢 ⛵ 🏠 🏡 🏢 🏰 🗼 🗽 🗻 🏖️ 🏕️ 🏝️ 🌍 🗺️ 📍',
    Activities: '⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🏸 🥊 🏋️ 🧘 🎯 🎮 🕹️ 🎲 🧩 🎨 🎭 🎬 🎤 🎧 🎼 🎹 🎸 🏆 🥇 🎟️',
    Objects: '⌚ 📱 💻 🖥️ ⌨️ 🖱️ 🖨️ 📷 📹 📺 🔋 💡 🔦 🕯️ 📚 📖 📝 ✏️ 📌 📎 🔑 🔒 🔔 📦 🎁 🛍️ 💰 💎 🧸 🧹 🛠️ ⚙️ ☂️',
    Symbols: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💕 💖 💯 ✅ ❌ ⚠️ ❓ ❗ ➕ ➖ ♻️ 🔥 ✨ 💫 🌟 ☮️ ♾️',
    Flags: '🏳️ 🏴 🏁 🚩 🏳️‍🌈 🇺🇸 🇬🇧 🇰🇷 🇯🇵 🇨🇳 🇫🇷 🇩🇪 🇮🇹 🇪🇸 🇨🇦 🇦🇺 🇧🇷 🇮🇳'
  }
  const labels = new Map([
    ['🌐','web globe internet'], ['🔍','search find'], ['▶️','play video'], ['✉️','mail email'], ['💬','chat message'], ['🛒','shop cart'], ['📚','books reading'], ['🎵','music'], ['🎬','movie film'], ['📰','news'], ['💻','computer work'], ['☁️','cloud'], ['📅','calendar'], ['🗺️','map'], ['🔒','lock security'], ['🧠','brain'], ['💼','briefcase business'], ['🏠','home house'], ['❤️','heart love'], ['⭐','star favorite'], ['📷','camera photo'], ['🎮','game'], ['🎨','art'], ['✨','sparkles']
  ])
  const searchableNames = {
    '😀':'grinning happy smile', '😂':'laugh crying tears', '😊':'smile happy blush', '😍':'heart eyes love', '😎':'cool sunglasses', '🥳':'party celebrate', '😭':'cry sad', '🤔':'think question',
    '👋':'wave hello', '👍':'thumbs up like', '👏':'clap applause', '🙏':'pray thanks', '💪':'strength muscle', '🐶':'dog puppy', '🐱':'cat kitten', '🦊':'fox', '🐻':'bear', '🐼':'panda', '🐸':'frog', '🐧':'penguin', '🦄':'unicorn', '🦋':'butterfly', '🐢':'turtle', '🐬':'dolphin',
    '🌷':'tulip flower', '🌹':'rose', '🌻':'sunflower', '🌱':'seedling plant', '🌲':'tree evergreen', '🍀':'clover luck', '🌈':'rainbow', '☀️':'sun sunny', '🌙':'moon night', '🔥':'fire hot', '❄️':'snowflake winter',
    '🍎':'apple fruit', '🍊':'orange fruit', '🍋':'lemon', '🍌':'banana', '🍉':'watermelon', '🍇':'grapes', '🍓':'strawberry', '🥑':'avocado', '🍕':'pizza', '🍔':'burger hamburger', '🍟':'fries', '🍣':'sushi', '🍰':'cake dessert', '☕':'coffee', '🧋':'bubble tea',
    '🚗':'car automobile', '🚲':'bicycle bike', '🚆':'train', '✈️':'airplane plane', '🚀':'rocket', '🏠':'house home', '🏢':'office building', '🏖️':'beach', '🏕️':'camping', '🌍':'earth world', '📍':'pin location',
    '⚽':'soccer football', '🏀':'basketball', '🎮':'video game gaming', '🎲':'dice', '🧩':'puzzle', '🎨':'paint art', '🎬':'movie film', '🎤':'microphone karaoke', '🎧':'headphones music', '🏆':'trophy winner',
    '⌚':'watch clock', '📱':'phone mobile', '💻':'laptop computer', '🖥️':'desktop monitor', '📷':'camera photo', '💡':'light bulb idea', '📚':'books reading', '📖':'book', '📝':'memo note', '✏️':'pencil write', '📌':'pushpin pin', '🔑':'key', '🔒':'lock secure', '🔔':'bell notification', '📦':'package box', '🎁':'gift present', '🛍️':'shopping bags', '⚙️':'gear settings', '❤️':'heart love red', '⭐':'star favorite', '✅':'check done', '❌':'cross no', '✨':'sparkle magic'
  }

  window.createBookmarkIconPicker = (root, input) => {
    const grid = root.querySelector('.bookmark-icon-choices')
    const search = root.querySelector('.bookmark-emoji-search')
    const category = root.querySelector('.bookmark-emoji-category')
    const empty = root.querySelector('.bookmark-emoji-empty')
    const entries = [...new Map(Object.entries(groups).filter(([name]) => name !== 'All').flatMap(([group, value]) => value.split(' ').map(emoji => [emoji, { emoji, group }]))).values()]
    const controls = new Map()
    for (const { emoji, group } of entries) {
      const button = document.createElement('button')
      const label = `${labels.get(emoji) || ''} ${searchableNames[emoji] || ''} ${group}`.trim()
      button.type = 'button'
      button.className = 'bookmark-icon-choice'
      button.textContent = emoji
      button.title = `${emoji} ${label}`
      button.setAttribute('aria-label', `${emoji}, ${label}`)
      button.setAttribute('aria-pressed', 'false')
      button.tabIndex = -1
      button.addEventListener('click', () => {
        input.value = emoji
        input.dispatchEvent(new Event('input', { bubbles: true }))
        root.dispatchEvent(new CustomEvent('bookmark-icon-selected', { bubbles: true, detail: { emoji } }))
        update()
        if (input.type === 'hidden') search.focus()
        else input.focus()
      })
      button.addEventListener('keydown', event => {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
        const visible = [...grid.querySelectorAll('.bookmark-icon-choice')].filter(item => !item.hidden)
        const index = visible.indexOf(button)
        const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowDown' ? 8 : -8
        const next = visible[(index + step + visible.length) % visible.length]
        if (next) { event.preventDefault(); next.focus() }
      })
      controls.set(emoji, { button, group, label })
      grid.append(button)
    }
    function update() {
      const query = search.value.trim().toLocaleLowerCase()
      const selectedGroup = category.value
      let visibleCount = 0
      for (const [emoji, item] of controls) {
        const matches = (selectedGroup === 'All' || item.group === selectedGroup) && (!query || `${emoji} ${item.label} ${item.group}`.toLocaleLowerCase().includes(query))
        item.button.hidden = !matches
        item.button.setAttribute('aria-pressed', String(input.value === emoji))
        item.button.tabIndex = matches && visibleCount === 0 ? 0 : -1
        if (matches) visibleCount += 1
      }
      empty.hidden = visibleCount > 0
    }
    search.addEventListener('input', update)
    category.addEventListener('change', update)
    input.addEventListener('input', update)
    update()
    return { update }
  }
})()
