import { defineDictionary, defineTranslation } from '@adrienlcp/i18n'

export default defineDictionary({
  app: {
    name: 'Tally'
  },
  backup: {
    cancel: 'Cancel',
    confirm: 'Replace',
    damaged: 'This backup file is damaged.',
    export: 'Export',
    import: 'Import',
    notABackup: 'This file is not a Tally backup.',
    replace: 'Replace everything with the backup of {day}?',
    storageRefused: 'The browser refused to store the backup.',
    title: 'Backup',
    unreadable: 'This file could not be read.'
  },
  belote: {
    heldOver: '{count:number} points held over',
    name: 'Belote',
    outcome: { failed: 'Failed', made: 'Made', tied: 'Tied' },
    rounding: { exact: 'To the point', label: 'Score', toTen: 'To the ten' },
    tie: { fails: 'Taker fails', heldOver: 'Held over', label: 'Tied deal' }
  },
  cards: {
    belote: 'Belote',
    capot: 'Capot',
    deal: 'Deal {number:number}',
    deals: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} deal', other: '{?} deals' } }
    }),
    dealsTitle: 'Deals',
    defencePoints: 'Defence {points:number}',
    nobody: 'No',
    taker: 'Taker',
    takersPoints: 'Taker’s points',
    variants: {
      to501: {
        caption: 'to 501 points',
        label: '501 points'
      },
      to1000: {
        caption: 'to 1,000 points',
        label: '1,000 points'
      },
      to2000: {
        caption: 'to 2,000 points',
        label: '2,000 points'
      }
    }
  },
  coinche: {
    announcedPoints: 'Announced points',
    announcements: { label: 'Announcements', with: 'With', without: 'Without' },
    bid: 'Contract',
    counting: {
      label: 'Points scored',
      points: 'Made',
      pointsAndBid: 'Made + contract'
    },
    logged: { failed: 'failed', made: 'made' },
    name: 'Coinche',
    outcome: { failed: 'Failed', made: 'Made' },
    stake: {
      coinched: 'Coinched',
      label: 'Coinche',
      plain: 'Plain',
      surcoinched: 'Surcoinched'
    }
  },
  common: {
    back: 'Back'
  },
  crash: {
    reload: 'Reload',
    title: 'Tally stopped'
  },
  darts: {
    bust: 'Bust',
    double: 'Double {number:number}',
    finish: {
      any: 'Anywhere',
      double: 'On a double',
      label: 'Finish'
    },
    left: '{count:number} left',
    miss: 'Miss',
    multiplier: 'Part of the board',
    multipliers: { double: 'Double', single: 'Single', triple: 'Triple' },
    name: 'Darts',
    triple: 'Triple {number:number}',
    variants: {
      from301: { caption: 'from 301 points', label: '301' },
      from501: { caption: 'from 501 points', label: '501' },
      from701: { caption: 'from 701 points', label: '701' }
    },
    visit: 'Visit {number:number}',
    visits: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} visit', other: '{?} visits' } }
    }),
    visitsTitle: 'Visits',
    wins: '{dart}, wins the game',
    won: '{name} wins in {count:number} darts'
  },
  draw: {
    again: 'Again',
    byFingers: 'With fingers',
    byNames: 'By names',
    done: 'Done',
    fingers: {
      atLeast: '{min:number} fingers at least',
      atMost: '{max:number} fingers at most',
      holdStill: defineTranslation('{count:plural}. Hold still…', {
        plural: { count: { one: '{?} finger', other: '{?} fingers' } }
      }),
      rest: 'Rest your fingers',
      surface: 'Draw with fingers'
    },
    kind: {
      label: 'Draw',
      one: 'One person',
      order: 'Playing order',
      teams: 'Teams'
    },
    name: 'Name {rank:number}',
    result: {
      finger: {
        one: 'It’s this finger.',
        order: 'Here is the playing order.',
        teams: 'Here are the teams.'
      },
      name: {
        one: 'It’s {name}.'
      },
      title: 'Result'
    },
    start: 'Draw',
    teamCount: {
      label: 'Number of teams',
      option: '{count:number} teams'
    },
    title: 'Draw'
  },
  frame: {
    close: 'End game',
    correct: 'Correct',
    correctEntry: 'Correct: {entry}',
    deal: { blank: 'Deal to write', write: 'Write' },
    dealer: { deals: '{name} deals', pass: '{sentence}, pass the deal' },
    member: 'First name',
    memberOf: '{side}, name {rank:number}',
    newSheet: 'New sheet',
    rematch: 'Rematch',
    removeEntry: 'Remove: {entry}',
    saveFailed:
      'The browser no longer saves this sheet: it will be lost when you leave the page.',
    score: 'Score',
    sides: {
      add: 'Add',
      player: 'Player {number:number}',
      remove: 'Remove {side}',
      team: 'Team {letter}'
    },
    start: 'Start',
    startFailed: 'The browser refused to store the sheet.',
    turn: '{name} to play',
    undo: 'Undo',
    variant: 'Game',
    verdict: {
      stopped: 'Game stopped',
      tied: 'Tied: {names}, {count:number} points',
      won: '{name} wins with {count:number} points',
      wonTo: defineTranslation(
        '{name} {people:plural} {winning:number} to {losing:number}',
        { plural: { people: { one: 'wins', other: 'win' } } }
      )
    }
  },
  free: {
    erase: 'Erase',
    line: 'Line {number:number}',
    lines: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} line', other: '{?} lines' } }
    }),
    linesTitle: 'Lines',
    name: 'Free sheet',
    next: 'Next player',
    sign: 'Change the sign',
    wins: {
      highest: 'The highest',
      label: 'Winning total',
      lowest: 'The lowest'
    }
  },
  hub: {
    newSheet: 'New sheet',
    resume: 'Resume'
  },
  language: {
    label: 'Language',
    names: {
      en: 'English',
      fr: 'Français'
    }
  },
  legal: {
    host: {
      body: 'The site is hosted by:',
      heading: 'Host'
    },
    intro:
      'Who publishes this site, what it keeps about you, and how to change that.',
    measurement: {
      body: 'Visits are counted by a tool I built, without cookies. A page view records the page’s address, the site you came from, your browser’s language and theme, and the width of its window. It records no IP address, and nothing that tells one visitor from another.',
      counted: 'Your visits are counted, anonymously.',
      exemption:
        'This measurement needs no consent under the CNIL’s guidelines, and you can still refuse it for this browser.',
      heading: 'Audience measurement',
      refused: 'Your visits are not counted in this browser.',
      refusedByBrowser:
        'Your browser sends Global Privacy Control, so your visits are never counted.',
      retention: defineTranslation(
        'Each record is kept {months:plural} at most.',
        {
          plural: { months: { one: '{?} month', other: '{?} months' } }
        }
      ),
      saveFailed:
        'Your browser did not keep this choice. Try again, or turn on Global Privacy Control.',
      storageBlocked:
        'This browser blocks site storage, so a refusal cannot be kept here. Turning on Global Privacy Control in your browser refuses measurement on every site.',
      switch: 'Count my visits'
    },
    publisher: {
      address:
        'As a non-professional publisher, I give the host’s identity in place of a postal address (LCEN, article 6-III-2).',
      body: 'This site is published by {name}, a private individual, not a business. You can write to me through <contact>this contact page</contact>.',
      heading: 'Publisher'
    },
    rights: {
      body: 'Under the GDPR, you may access, correct or erase what concerns you, or object to its use. Ask through <contact>the contact page</contact>; I answer within a month.',
      complaint:
        'If you believe your rights are not respected, you may lodge a complaint with the <authority>CNIL</authority>.',
      heading: 'Your rights'
    },
    storage: {
      analyticsOptOut:
        'Your refusal of audience measurement, if you turn it off below.',
      device:
        'This site sets no cookies. What it remembers stays in your browser, for this site only, until you clear it:',
      heading: 'What this site stores',
      locale: 'The language you picked.',
      names: 'The names you typed, to offer them again.',
      server: 'Nothing about you is kept on a server.',
      sheets: 'Your score sheets, one per game.',
      theme: 'The theme you picked, light or dark.'
    },
    thirdParties: {
      body: 'Your browser talks to this site only. Its host, Cloudflare, receives your IP address with each request, to deliver the page and protect the site from abuse.',
      heading: 'Who else receives your data'
    },
    title: 'Legal notice and privacy'
  },
  notFound: {
    title: 'Page not found',
    toHub: 'Home'
  },
  petanque: {
    end: 'End {number:number}',
    ends: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} end', other: '{?} ends' } }
    }),
    endsTitle: 'Ends',
    name: 'Pétanque',
    points: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} point', other: '{?} points' } }
    }),
    pointsLabel: 'Points',
    track: defineTranslation('{total:plural} out of {target:number}', {
      plural: { total: { one: '{?} point', other: '{?} points' } }
    }),
    variants: {
      to11: {
        caption: 'to 11 points',
        label: '11 points'
      },
      to13: {
        caption: 'to 13 points',
        label: '13 points'
      }
    },
    whoScores: 'Who scores'
  },
  shell: {
    footer: {
      backup: 'Backup',
      credit: 'Made by <author>{name}</author>',
      legal: 'Legal notice and privacy',
      source: 'Source code'
    },
    skipLink: 'Skip to content'
  },
  skittles: {
    miss: 'Miss',
    misses: { label: 'Three misses', out: 'Out', playOn: 'Plays on' },
    missesInARow: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} miss', other: '{?} misses in a row' } }
    }),
    name: 'Finnish skittles',
    out: 'Out',
    throw: 'Throw {number:number}',
    throws: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} throw', other: '{?} throws' } }
    }),
    throwsTitle: 'Throws',
    wins: '{count:number}, wins the game'
  },
  tarot: {
    alone: 'alone',
    bouts: 'Attack’s bouts',
    contract: 'Contract',
    contracts: {
      guard: 'Guard',
      guardAgainst: 'Guard against',
      guardWithout: 'Guard without',
      small: 'Small'
    },
    deal: '{taken}: {ended}',
    handful: {
      double: 'Double',
      label: 'Handful',
      none: 'None',
      single: 'Single',
      triple: 'Triple'
    },
    kingCalled: 'King called',
    name: 'Tarot',
    newDeal: 'New deal',
    outcome: {
      failed: 'Failed by {margin:number}',
      made: 'Made by {margin:number}'
    },
    ownKing: 'Alone',
    petit: {
      attack: 'Attack',
      defence: 'Defence',
      label: 'Petit in the last trick',
      none: 'No'
    },
    points: 'Attack’s points',
    slam: {
      announcedFailed: 'Announced, failed',
      announcedMade: 'Announced, made',
      defence: 'By the defence',
      label: 'Slam',
      made: 'Made',
      none: 'No'
    },
    taker: 'Taker',
    toMake: '{goal:number} to make',
    with: 'with {name}'
  },
  theme: {
    dark: 'Dark',
    label: 'Theme',
    light: 'Light',
    system: 'System'
  },
  yams: {
    bonus: 'Bonus',
    cell: '{name}, {line}: {value}',
    cells: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} cell', other: '{?} cells' } }
    }),
    clear: 'Clear the cell',
    empty: 'empty',
    grid: 'Grid',
    lines: {
      chance: 'Chance',
      fives: 'Fives',
      fourOfAKind: 'Four of a kind',
      fours: 'Fours',
      fullHouse: 'Full house',
      largeStraight: 'Large straight',
      ones: 'Ones',
      sixes: 'Sixes',
      smallStraight: 'Small straight',
      threeOfAKind: 'Three of a kind',
      threes: 'Threes',
      twos: 'Twos',
      yams: 'Yams'
    },
    name: 'Yams',
    total: 'Total'
  }
})
