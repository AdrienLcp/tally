const WORD_COUNT = 2 ** 32

/**
 * A whole number from 0 up to `bound`, `bound` left out, each as likely as
 * the others: a word that would make the low remainders come out more often
 * is thrown away and another one asked for.
 */
export const wholeBelow = ({
  bound,
  nextWord
}: {
  bound: number
  /** A whole number from 0 up to 2³², every one as likely. */
  nextWord: () => number
}): number => {
  const evenlySharedWords = WORD_COUNT - (WORD_COUNT % bound)
  let word = nextWord()

  while (word >= evenlySharedWords) {
    word = nextWord()
  }

  return word % bound
}

const browserWord = (): number => {
  const [word = 0] = crypto.getRandomValues(new Uint32Array(1))

  return word
}

/** The app's one source of chance: the browser's own, with no bias. */
export const randomBelow = (bound: number): number =>
  wholeBelow({ bound, nextWord: browserWord })
