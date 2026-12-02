const HISTORY_STORAGE_KEY = 'magao-da-massa.search-history.v1'
const MAX_HISTORY_ITEMS = 10
const searchArea = document.querySelector('#search-area')
const searchForm = document.querySelector('#search-form')
const searchInput = document.querySelector('#search-input')
const searchHistorySection = document.querySelector('#search-history-section')
const searchHistoryList = document.querySelector('#search-history')

function normalizeQuery(query) {
   return query.trim().replace(/\s+/g, ' ')
}

function loadSearchHistory() {
   try {
      const savedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY)
      if (!savedHistory) return []

      const seenQueries = new Set()
      return JSON.parse(savedHistory)
         .filter(query => typeof query === 'string')
         .map(normalizeQuery)
         .filter(query => {
            const normalizedQuery = query.toLowerCase()
            if (!query || seenQueries.has(normalizedQuery)) return false
            seenQueries.add(normalizedQuery)
            return true
         })
         .slice(0, MAX_HISTORY_ITEMS)
   } catch {
      return []
   }
}

let searchHistory = loadSearchHistory()

function saveSearchHistory() {
   try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(searchHistory))
   } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
   }
}

function renderSearchHistory(showHistory = false) {
   searchHistoryList.replaceChildren()

   searchHistory.forEach(query => {
      const item = document.createElement('li')
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = query
      button.addEventListener('click', () => {
         searchInput.value = query
         searchForm.requestSubmit()
      })
      item.append(button)
      searchHistoryList.append(item)
   })

   searchHistorySection.hidden = !showHistory || searchHistory.length === 0
}

searchForm.addEventListener('submit', event => {
   event.preventDefault()
   const query = normalizeQuery(searchInput.value)
   if (!query) {
      searchInput.focus()
      return
   }

   searchInput.value = query
   searchHistory = [
      query,
      ...searchHistory.filter(item => item.toLowerCase() !== query.toLowerCase())
   ].slice(0, MAX_HISTORY_ITEMS)
   saveSearchHistory()
   renderSearchHistory(searchArea.contains(document.activeElement))
})

searchInput.addEventListener('focus', () => renderSearchHistory(true))
searchArea.addEventListener('focusout', event => {
   if (!searchArea.contains(event.relatedTarget)) {
      searchHistorySection.hidden = true
   }
})

renderSearchHistory()

function toggleMode() {
   const html = document.documentElement
   html.classList.toggle ("light")

   const img = document.querySelector ("#profile img")

   if(html.classList.contains('light')) {
    img.setAttribute('src', './Fotos/Roxin.png')

   } else {
    img.setAttribute('src', './Fotos/Amarelão.png')
   }
}