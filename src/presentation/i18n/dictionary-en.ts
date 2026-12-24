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
  common: {
    back: 'Back'
  },
  crash: {
    reload: 'Reload',
    title: 'Tally stopped'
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
      dealer: 'Who deals',
      label: 'Draw',
      order: 'Playing order',
      starter: 'Who starts',
      teams: 'Teams'
    },
    name: 'Name {rank:number}',
    result: {
      finger: {
        dealer: 'This finger deals.',
        order: 'Here is the playing order.',
        starter: 'This finger starts.',
        teams: 'Here are the teams.'
      },
      name: {
        dealer: '{name} deals.',
        starter: '{name} starts.'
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
    member: 'First name',
    memberOf: '{side}, name {rank:number}',
    newSheet: 'New sheet',
    rematch: 'Rematch',
    saveFailed:
      'The browser no longer saves this sheet: it will be lost when you leave the page.',
    score: 'Score',
    sides: {
      player: 'Player {number:number}',
      team: 'Team {letter}'
    },
    start: 'Start',
    startFailed: 'The browser refused to store the sheet.',
    variant: 'Game'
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
    correctEnd: 'Correct end {number:number}',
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
    removeEnd: 'Remove end {number:number}',
    track: defineTranslation('{total:plural} out of {target:number}', {
      plural: { total: { one: '{?} point', other: '{?} points' } }
    }),
    undo: 'Undo',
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
    verdict: {
      stopped: 'Game stopped',
      won: defineTranslation(
        '{name} {people:plural} {winning:number} to {losing:number}',
        { plural: { people: { one: 'wins', other: 'win' } } }
      )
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
  theme: {
    dark: 'Dark',
    label: 'Theme',
    light: 'Light',
    system: 'System'
  }
})
