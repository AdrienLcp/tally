import { defineDictionary, defineTranslation } from '@adrienlcp/i18n'

/** The reference dictionary: its keys are the type every other locale is held to. */
export const FR_DICTIONARY = defineDictionary({
  app: {
    name: 'Tally'
  },
  backup: {
    cancel: 'Annuler',
    confirm: 'Remplacer',
    damaged: 'Ce fichier de sauvegarde est abîmé.',
    export: 'Exporter',
    import: 'Importer',
    notABackup: 'Ce fichier n’est pas une sauvegarde de Tally.',
    replace: 'Remplacer tout par la sauvegarde du {day} ?',
    storageRefused: 'Le navigateur a refusé d’enregistrer la sauvegarde.',
    title: 'Sauvegarde',
    unreadable: 'Ce fichier n’a pas pu être lu.'
  },
  belote: {
    heldOver: '{count:number} points en jeu',
    name: 'Belote',
    outcome: { failed: 'Chute', made: 'Réussie', tied: 'Litige' },
    rounding: { exact: 'Au point', label: 'Score', toTen: 'À la dizaine' },
    tie: { fails: 'Chute', heldOver: 'Litige', label: 'Égalité' }
  },
  cards: {
    belote: 'Belote',
    capot: 'Capot',
    deal: 'Donne {number:number}',
    deals: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} donne', other: '{?} donnes' } }
    }),
    dealsTitle: 'Donnes',
    defencePoints: 'Défense {points:number}',
    nobody: 'Non',
    taker: 'Preneur',
    takersPoints: 'Points du preneur',
    variants: {
      to501: {
        caption: 'en 501 points',
        label: '501 points'
      },
      to1000: {
        caption: 'en 1\u00A0000 points',
        label: '1\u00A0000 points'
      },
      to2000: {
        caption: 'en 2\u00A0000 points',
        label: '2\u00A0000 points'
      }
    }
  },
  coinche: {
    announcedPoints: 'Points d’annonces',
    announcements: { label: 'Annonces', with: 'Avec', without: 'Sans' },
    bid: 'Contrat',
    counting: {
      label: 'Points marqués',
      points: 'Faits',
      pointsAndBid: 'Faits + contrat'
    },
    logged: { failed: 'chute', made: 'réussi' },
    name: 'Coinche',
    outcome: { failed: 'Chute', made: 'Réussi' },
    stake: {
      coinched: 'Coinché',
      label: 'Coinche',
      plain: 'Simple',
      surcoinched: 'Surcoinché'
    }
  },
  common: {
    back: 'Retour'
  },
  crash: {
    reload: 'Recharger',
    title: 'Tally s’est arrêté'
  },
  darts: {
    bust: 'Dépassé',
    double: 'Double {number:number}',
    finish: {
      any: 'N’importe où',
      double: 'Sur un double',
      label: 'Finir'
    },
    left: 'reste {count:number}',
    miss: 'Raté',
    multiplier: 'Zone touchée',
    multipliers: { double: 'Double', single: 'Simple', triple: 'Triple' },
    name: 'Fléchettes',
    triple: 'Triple {number:number}',
    variants: {
      from301: { caption: 'en 301 points', label: '301' },
      from501: { caption: 'en 501 points', label: '501' },
      from701: { caption: 'en 701 points', label: '701' }
    },
    visit: 'Volée {number:number}',
    visits: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} volée', other: '{?} volées' } }
    }),
    visitsTitle: 'Volées',
    wins: '{dart}, gagne la partie',
    won: '{name} gagne en {count:number} fléchettes'
  },
  draw: {
    again: 'Relancer',
    byFingers: 'Avec les doigts',
    byNames: 'Par les prénoms',
    done: 'Terminer',
    fingers: {
      atLeast: '{min:number} doigts au moins',
      atMost: '{max:number} doigts au plus',
      holdStill: defineTranslation('{count:plural}. Ne bougez plus…', {
        plural: { count: { one: '{?} doigt', other: '{?} doigts' } }
      }),
      rest: 'Posez vos doigts',
      surface: 'Tirage avec les doigts'
    },
    kind: {
      label: 'Tirage',
      one: 'Une personne',
      order: 'L’ordre de jeu',
      teams: 'Les équipes'
    },
    name: 'Prénom {rank:number}',
    result: {
      finger: {
        one: 'C’est ce doigt.',
        order: 'Voici l’ordre de jeu.',
        teams: 'Voici les équipes.'
      },
      name: {
        one: 'C’est {name}.'
      },
      title: 'Résultat'
    },
    start: 'Tirer',
    teamCount: {
      label: 'Nombre d’équipes',
      option: '{count:number} équipes'
    },
    title: 'Tirage au sort'
  },
  frame: {
    close: 'Fin de partie',
    correct: 'Corriger',
    correctEntry: 'Corriger : {entry}',
    deal: { blank: 'Donne à inscrire', write: 'Inscrire' },
    dealer: { deals: '{name} distribue', pass: '{sentence}, passer la donne' },
    member: 'Prénom',
    memberOf: '{side}, prénom {rank:number}',
    newSheet: 'Nouvelle feuille',
    rematch: 'Revanche',
    removeEntry: 'Retirer : {entry}',
    saveFailed:
      'Le navigateur n’enregistre plus cette feuille : elle sera perdue en quittant la page.',
    score: 'Score',
    sides: {
      add: 'Ajouter',
      player: 'Joueur {number:number}',
      remove: 'Retirer {side}',
      team: 'Équipe {letter}'
    },
    start: 'Commencer',
    startFailed: 'Le navigateur a refusé d’enregistrer la feuille.',
    turn: 'À {name} de jouer',
    undo: 'Annuler',
    variant: 'Partie',
    verdict: {
      stopped: 'Partie arrêtée',
      tied: 'Égalité : {names}, {count:number} points',
      won: '{name} gagne avec {count:number} points',
      wonTo: defineTranslation(
        '{name} {people:plural} {winning:number} à {losing:number}',
        { plural: { people: { one: 'gagne', other: 'gagnent' } } }
      )
    }
  },
  free: {
    erase: 'Effacer',
    line: 'Ligne {number:number}',
    lines: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} ligne', other: '{?} lignes' } }
    }),
    linesTitle: 'Lignes',
    name: 'Feuille libre',
    next: 'Joueur suivant',
    sign: 'Changer le signe',
    wins: {
      highest: 'Le plus haut',
      label: 'Total gagnant',
      lowest: 'Le plus bas'
    }
  },
  hub: {
    newSheet: 'Nouvelle feuille',
    resume: 'Reprendre'
  },
  language: {
    label: 'Langue',
    names: {
      en: 'English',
      fr: 'Français'
    }
  },
  legal: {
    host: {
      body: 'Le site est hébergé par :',
      heading: 'Hébergeur'
    },
    intro:
      'Qui édite ce site, ce qu’il conserve de vous, et comment le changer.',
    measurement: {
      body: 'Les visites sont comptées par un outil que j’ai construit, sans cookie. Une page vue enregistre l’adresse de la page, le site d’où vous venez, la langue et le thème de votre navigateur, et la largeur de sa fenêtre. Elle n’enregistre ni adresse IP, ni rien qui distingue un visiteur d’un autre.',
      counted: 'Vos visites sont comptées, anonymement.',
      exemption:
        'Cette mesure est dispensée de consentement selon les lignes directrices de la CNIL, et vous pouvez tout de même la refuser pour ce navigateur.',
      heading: 'Mesure d’audience',
      refused: 'Vos visites ne sont pas comptées dans ce navigateur.',
      refusedByBrowser:
        'Votre navigateur envoie le signal Global Privacy Control : vos visites ne sont jamais comptées.',
      retention: defineTranslation(
        'Chaque enregistrement est conservé {months:plural} au plus.',
        { plural: { months: { one: '{?} mois', other: '{?} mois' } } }
      ),
      saveFailed:
        'Votre navigateur n’a pas conservé ce choix. Réessayez, ou activez Global Privacy Control.',
      storageBlocked:
        'Ce navigateur bloque le stockage des sites : un refus ne peut pas y être conservé. Activer Global Privacy Control dans votre navigateur refuse la mesure sur tous les sites.',
      switch: 'Compter mes visites'
    },
    publisher: {
      address:
        'Éditeur non professionnel, je donne l’identité de l’hébergeur à la place d’une adresse postale (LCEN, article 6-III-2).',
      body: 'Ce site est édité par {name}, à titre de particulier et non de professionnel. Vous pouvez m’écrire depuis <contact>cette page de contact</contact>.',
      heading: 'Éditeur'
    },
    rights: {
      body: 'Le RGPD vous permet d’accéder à ce qui vous concerne, de le rectifier ou de l’effacer, et de vous opposer à son utilisation. Demandez-le depuis <contact>la page de contact</contact> ; je réponds sous un mois.',
      complaint:
        'Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la <authority>CNIL</authority>.',
      heading: 'Vos droits'
    },
    storage: {
      analyticsOptOut:
        'Votre refus de la mesure d’audience, si vous la désactivez plus bas.',
      device:
        'Ce site ne dépose aucun cookie. Ce qu’il retient reste dans votre navigateur, pour ce seul site, jusqu’à ce que vous l’effaciez :',
      heading: 'Ce que ce site conserve',
      locale: 'La langue choisie.',
      names: 'Les prénoms saisis, pour vous les proposer à nouveau.',
      server: 'Rien vous concernant n’est conservé sur un serveur.',
      sheets: 'Vos feuilles de score, une par partie.',
      theme: 'Le thème choisi, clair ou sombre.'
    },
    thirdParties: {
      body: 'Votre navigateur ne communique qu’avec ce site. Son hébergeur, Cloudflare, reçoit votre adresse IP à chaque requête, pour servir la page et protéger le site des abus.',
      heading: 'Qui d’autre reçoit vos données'
    },
    title: 'Mentions légales et confidentialité'
  },
  notFound: {
    title: 'Page introuvable',
    toHub: 'Accueil'
  },
  petanque: {
    end: 'Mène {number:number}',
    ends: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} mène', other: '{?} mènes' } }
    }),
    endsTitle: 'Mènes',
    name: 'Pétanque',
    points: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} point', other: '{?} points' } }
    }),
    pointsLabel: 'Points',
    track: defineTranslation('{total:plural} sur {target:number}', {
      plural: { total: { one: '{?} point', other: '{?} points' } }
    }),
    variants: {
      to11: {
        caption: 'en 11 points',
        label: '11 points'
      },
      to13: {
        caption: 'en 13 points',
        label: '13 points'
      }
    },
    whoScores: 'Qui marque'
  },
  shell: {
    footer: {
      backup: 'Sauvegarde',
      credit: 'Réalisé par <author>{name}</author>',
      legal: 'Mentions légales et confidentialité',
      source: 'Code source'
    },
    skipLink: 'Aller au contenu'
  },
  skittles: {
    miss: 'Raté',
    misses: { label: 'Trois ratés', out: 'Éliminé', playOn: 'Continue' },
    missesInARow: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} raté', other: '{?} ratés de suite' } }
    }),
    name: 'Quilles finlandaises',
    out: 'Éliminé',
    throw: 'Lancer {number:number}',
    throws: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} lancer', other: '{?} lancers' } }
    }),
    throwsTitle: 'Lancers',
    wins: '{count:number}, gagne la partie'
  },
  tarot: {
    alone: 'sans partenaire',
    bouts: 'Bouts de l’attaque',
    contract: 'Contrat',
    contracts: {
      guard: 'Garde',
      guardAgainst: 'Garde contre',
      guardWithout: 'Garde sans',
      small: 'Petite'
    },
    deal: '{taken} : {ended}',
    handful: {
      double: 'Double',
      label: 'Poignée',
      none: 'Aucune',
      single: 'Simple',
      triple: 'Triple'
    },
    kingCalled: 'Roi appelé chez',
    name: 'Tarot',
    newDeal: 'Nouvelle donne',
    outcome: {
      failed: 'Chutée de {margin:number}',
      made: 'Réussie de {margin:number}'
    },
    ownKing: 'Seul',
    petit: {
      attack: 'Attaque',
      defence: 'Défense',
      label: 'Petit au bout',
      none: 'Non'
    },
    points: 'Points de l’attaque',
    slam: {
      announcedFailed: 'Annoncé, chuté',
      announcedMade: 'Annoncé, réussi',
      defence: 'De la défense',
      label: 'Chelem',
      made: 'Réussi',
      none: 'Non'
    },
    taker: 'Preneur',
    toMake: '{goal:number} à faire',
    with: 'avec {name}'
  },
  theme: {
    dark: 'Sombre',
    label: 'Thème',
    light: 'Clair',
    system: 'Système'
  },
  yams: {
    bonus: 'Bonus',
    cell: '{name}, {line} : {value}',
    cells: defineTranslation('{count:plural}', {
      plural: { count: { one: '{?} case', other: '{?} cases' } }
    }),
    clear: 'Vider la case',
    empty: 'vide',
    grid: 'Grille',
    lines: {
      chance: 'Chance',
      fives: 'Cinq',
      fourOfAKind: 'Carré',
      fours: 'Quatre',
      fullHouse: 'Full',
      largeStraight: 'Grande suite',
      ones: 'As',
      sixes: 'Six',
      smallStraight: 'Petite suite',
      threeOfAKind: 'Brelan',
      threes: 'Trois',
      twos: 'Deux',
      yams: 'Yams'
    },
    name: 'Yams',
    total: 'Total'
  }
})
