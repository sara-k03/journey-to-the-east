// Which levels the player has passed, saved in their browser as { [levelId]: true }.
const KEY = 'jtte-passed'

function read() {
  try {
    const all = JSON.parse(localStorage.getItem(KEY))
    return all && typeof all === 'object' ? all : {}
  } catch {
    return {}
  }
}

export function hasPassed(levelId) {
  return read()[levelId] === true
}

export function markPassed(levelId) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), [levelId]: true }))
  } catch {
    // Storage unavailable (private mode, blocked site data): the pass just won't be remembered.
  }
}
