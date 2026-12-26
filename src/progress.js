// What the player has done, saved in their browser.
//   jtte-passed:  { [levelId]: true } for each level passed
//   jtte-percent: { [levelId]: 0-100 } for levels that fill up bit by bit (e.g. Maratha's words)
const PASSED = 'jtte-passed'
const PERCENT = 'jtte-percent'

function read(key) {
  try {
    const all = JSON.parse(localStorage.getItem(key))
    return all && typeof all === 'object' ? all : {}
  } catch {
    return {}
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable (private mode, blocked site data): progress just won't be remembered.
  }
}

export function hasPassed(levelId) {
  return read(PASSED)[levelId] === true
}

export function markPassed(levelId) {
  write(PASSED, { ...read(PASSED), [levelId]: true })
}

// How far along a level is, for the home page's progress bars.
export function levelPercent(levelId) {
  if (hasPassed(levelId)) return 100
  const percent = Number(read(PERCENT)[levelId])
  return Number.isFinite(percent) ? Math.min(100, Math.max(0, Math.floor(percent))) : 0
}

export function setLevelPercent(levelId, percent) {
  write(PERCENT, { ...read(PERCENT), [levelId]: percent })
}

// Forget a level's pass and partial progress (the level's own saved state is cleared by the level).
export function resetLevel(levelId) {
  const { [levelId]: _passed, ...passed } = read(PASSED)
  const { [levelId]: _percent, ...percent } = read(PERCENT)
  write(PASSED, passed)
  write(PERCENT, percent)
}
