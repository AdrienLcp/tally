// The live pétanque sheet. The state is the list of ends; the totals, the
// tracks, the entry and the log are derived from it on every change.
const TARGET = 13
const SIDES = ['a', 'b']
const POINTS = [1, 2, 3, 4, 5, 6]
const PAWNS = { a: ['red', 'A'], b: ['blue', 'B'] }
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const NOTHING = { points: null, side: null }

const icon = (paths) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`
const PENCIL = icon('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>')
const BIN = icon('<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13M10 11v5M14 11v5"/>')

let nextId = 1
const makeEnd = (side, points) => ({ id: nextId++, points, side })

let ends = [
  ['a', 2],
  ['b', 1],
  ['b', 3],
  ['a', 1],
  ['a', 3],
  ['b', 2],
  ['a', 1],
  ['b', 1],
  ['a', 2]
].map(([side, points]) => makeEnd(side, points))
// What the entry holds: a side, its points, or both for an end being corrected.
let pick = NOTHING
let editing = null
let booted = false

const stillMotion = matchMedia('(prefers-reduced-motion: reduce)')
const $ = (selector, root = document) => root.querySelector(selector)
const other = (side) => (side === 'a' ? 'b' : 'a')

const names = Object.fromEntries(
  SIDES.map((side) => [
    side,
    $(`.side[data-side="${side}"] .side__name`).textContent.trim()
  ])
)

// The score after each end.
const running = (list) => {
  const totals = { a: 0, b: 0 }

  return list.map((end) => {
    totals[end.side] += end.points

    return { ...totals }
  })
}

// A sheet holds when no side passes 13 and nothing is played after a 13.
const holds = (list) => {
  const totals = { a: 0, b: 0 }

  return list.every((end) => {
    if (totals.a === TARGET || totals.b === TARGET) {
      return false
    }

    totals[end.side] += end.points

    return totals[end.side] <= TARGET
  })
}

console.assert(
  JSON.stringify(running(ends).at(-1)) === '{"a":9,"b":7}' &&
    holds(ends) &&
    !holds([...ends, { points: 5, side: 'a' }]) &&
    !holds([{ points: 13, side: 'a' }, { points: 1, side: 'b' }]),
  'the sheet opens at 9–7 and refuses a score past 13'
)

// Where the entry writes: the end being corrected, or a new one at the end.
const slot = () => {
  const index = ends.findIndex((end) => end.id === editing)

  return index === -1 ? ends.length : index
}

const offered = (side, points) =>
  holds(ends.toSpliced(slot(), editing === null ? 0 : 1, { points, side }))

const die = (points) =>
  `<span class="die" data-n="${points}">${'<i></i>'.repeat(points)}</span>`

// A figure that changes cross-fades, the new one rising into place.
const setFigure = (element, value) => {
  const text = String(value)

  if (element.textContent === text) {
    return
  }

  if (booted) {
    const shift = (y) => (stillMotion.matches ? {} : { transform: `translateY(${y})` })
    const timing = { duration: 240, easing: EASE }
    const ghost = element.cloneNode(true)
    const drop = () => ghost.remove()

    ghost.removeAttribute('data-total')
    ghost.setAttribute('aria-hidden', 'true')
    element.after(ghost)
    ghost
      .animate(
        [
          { opacity: 1, ...shift('0') },
          { opacity: 0, ...shift('-16%') }
        ],
        { ...timing, fill: 'forwards' }
      )
      .finished.then(drop, drop)
    element.animate(
      [
        { opacity: 0, ...shift('16%') },
        { opacity: 1, ...shift('0') }
      ],
      timing
    )
  }

  element.textContent = text
}

// The pips a side has just won light one after the other.
const renderTrack = (track, total) => {
  const pips = [...track.children]
  const before = pips.filter((pip) => pip.hasAttribute('data-on')).length

  pips.forEach((pip, index) => {
    const lights = index >= before && index < total

    pip.style.transitionDelay = lights ? `${(index - before) * 45}ms` : '0ms'
    pip.toggleAttribute('data-on', index < total)
  })
  track.setAttribute('aria-label', `${total} points sur ${TARGET}`)
}

// A side or a number of points is offered when the sheet would hold with it.
const renderEntry = () => {
  for (const button of document.querySelectorAll('.pick')) {
    const side = button.dataset.side

    button.disabled =
      pick.points === null
        ? !POINTS.some((points) => offered(side, points))
        : !offered(side, pick.points)
    button.setAttribute('aria-pressed', String(pick.side === side))
  }

  for (const key of document.querySelectorAll('#keys .key')) {
    const points = Number(key.dataset.points)

    key.disabled =
      pick.side === null
        ? !SIDES.some((side) => offered(side, points))
        : !offered(pick.side, points)
    key.setAttribute('aria-pressed', String(pick.points === points))
  }

  $('#keys').dataset.side = pick.side ?? ''
  $('#entry-title').textContent = `Mène ${slot() + 1}`
}

// A row opens its place then appears; it leaves the other way round, and
// quits the list once both beats are over.
const enter = (item, list) => {
  if (booted) {
    item.dataset.enter = ''
    item.dataset.new = ''
  }

  list.prepend(item)

  if (booted) {
    void item.offsetHeight
    delete item.dataset.enter
  }
}

const leave = (item) => {
  item.dataset.leaving = ''
  item.inert = true
  void item.offsetHeight
  Promise.allSettled(
    item.getAnimations().map((animation) => animation.finished)
  ).then(() => item.remove())
}

const makeRow = (id) => {
  const item = document.createElement('li')

  item.dataset.id = id
  item.innerHTML =
    '<div class="log__row">' +
    '<span class="log__n"></span>' +
    '<span class="pawn pawn--s" role="img"></span>' +
    '<span class="face" role="img"></span>' +
    '<span class="log__score"></span>' +
    `<button class="round round--soft" type="button" data-act="edit" title="Corriger">${PENCIL}</button>` +
    `<button class="round round--soft" type="button" data-act="remove" title="Retirer">${BIN}</button>` +
    '</div>'

  return item
}

const renderLog = (scores) => {
  const list = $('#log')
  const rows = new Map()

  for (const item of list.querySelectorAll('li:not([data-leaving])')) {
    const id = Number(item.dataset.id)

    if (ends.some((end) => end.id === id)) {
      rows.set(id, item)
    } else {
      leave(item)
    }
  }

  ends.forEach((end, index) => {
    let item = rows.get(end.id)

    if (item === undefined) {
      item = makeRow(end.id)
      enter(item, list)
    }

    const [number, pawn, face, score] = $('.log__row', item).children
    const [edit, remove] = item.querySelectorAll('button')
    const [colour, letter] = PAWNS[end.side]
    const { a, b } = scores[index]

    number.textContent = index + 1
    pawn.dataset.pawn = colour
    pawn.textContent = letter
    pawn.setAttribute('aria-label', names[end.side])

    if (face.dataset.n !== String(end.points)) {
      // New pips grow in, on a corrected end too.
      item.toggleAttribute('data-new', booted)
      face.dataset.n = end.points
      face.innerHTML = die(end.points)
      face.setAttribute('aria-label', end.points === 1 ? '1 point' : `${end.points} points`)
    }

    score.innerHTML = end.side === 'a' ? `<b>${a}</b>–${b}` : `${a}–<b>${b}</b>`
    item.toggleAttribute('data-editing', editing === end.id)
    edit.setAttribute('aria-label', `Corriger la mène ${index + 1}`)
    edit.setAttribute('aria-pressed', String(editing === end.id))
    remove.setAttribute('aria-label', `Retirer la mène ${index + 1}`)
  })
}

const render = () => {
  const scores = running(ends)
  const totals = scores.at(-1) ?? { a: 0, b: 0 }
  const winner = SIDES.find((side) => totals[side] === TARGET)
  const entering = winner === undefined || editing !== null

  for (const side of SIDES) {
    const root = $(`.side[data-side="${side}"]`)

    setFigure($('[data-total]', root), totals[side])
    renderTrack($('.track', root), totals[side])
  }

  renderEntry()
  $('#entry-swap').toggleAttribute('data-closed', !entering)
  $('#result-swap').toggleAttribute('data-closed', entering)

  if (winner !== undefined) {
    const [colour, letter] = PAWNS[winner]

    $('#result-pawn').dataset.pawn = colour
    $('#result-pawn').textContent = letter
    $('#result-text').textContent =
      `${names[winner]} gagnent ${totals[winner]} à ${totals[other(winner)]}`
  }

  $('#undo').disabled = ends.length === 0
  renderLog(scores)
  booted = true
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button')

  if (button === null) {
    return
  }

  const id = Number(button.closest('li')?.dataset.id)

  if (button.classList.contains('pick')) {
    const side = button.dataset.side

    pick = { ...pick, side: pick.side === side ? null : side }
  } else if (button.dataset.points !== undefined) {
    const points = Number(button.dataset.points)

    pick = { ...pick, points: pick.points === points ? null : points }
  } else if (button.id === 'undo') {
    ends = ends.slice(0, -1)
    editing = null
    pick = NOTHING
  } else if (button.dataset.act === 'edit') {
    const { points, side } = ends.find((end) => end.id === id)

    // The entry takes the end's place: change its side or its points.
    editing = editing === id ? null : id
    pick = editing === null ? NOTHING : { points, side }
    render()

    if (editing !== null) {
      $('#entry-swap').scrollIntoView({
        behavior: stillMotion.matches ? 'auto' : 'smooth',
        block: 'center'
      })
    }

    return
  } else if (button.dataset.act === 'remove') {
    ends = ends.filter((end) => end.id !== id)

    if (editing === id) {
      editing = null
      pick = NOTHING
    }
  } else {
    return
  }

  // A side and its points make an end.
  if (pick.side !== null && pick.points !== null) {
    ends =
      editing === null
        ? [...ends, makeEnd(pick.side, pick.points)]
        : ends.map((end) => (end.id === editing ? { ...end, ...pick } : end))
    editing = null
    pick = NOTHING
  }

  render()
})

render()
