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
  common: {
    back: 'Retour'
  },
  crash: {
    reload: 'Recharger',
    title: 'Tally s’est arrêté'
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
      dealer: 'Qui donne',
      label: 'Tirage',
      order: 'L’ordre de jeu',
      starter: 'Qui commence',
      teams: 'Les équipes'
    },
    name: 'Prénom {rank:number}',
    result: {
      finger: {
        dealer: 'Ce doigt donne.',
        order: 'Voici l’ordre de jeu.',
        starter: 'Ce doigt commence.',
        teams: 'Voici les équipes.'
      },
      name: {
        dealer: '{name} donne.',
        starter: '{name} commence.'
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
    member: 'Prénom',
    memberOf: '{side}, prénom {rank:number}',
    newSheet: 'Nouvelle feuille',
    rematch: 'Revanche',
    saveFailed:
      'Le navigateur n’enregistre plus cette feuille : elle sera perdue en quittant la page.',
    score: 'Score',
    sides: {
      player: 'Joueur {number:number}',
      team: 'Équipe {letter}'
    },
    start: 'Commencer',
    startFailed: 'Le navigateur a refusé d’enregistrer la feuille.',
    variant: 'Partie'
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
    correctEnd: 'Corriger la mène {number:number}',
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
    removeEnd: 'Retirer la mène {number:number}',
    track: defineTranslation('{total:plural} sur {target:number}', {
      plural: { total: { one: '{?} point', other: '{?} points' } }
    }),
    undo: 'Annuler',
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
    verdict: {
      stopped: 'Partie arrêtée',
      won: defineTranslation(
        '{name} {people:plural} {winning:number} à {losing:number}',
        { plural: { people: { one: 'gagne', other: 'gagnent' } } }
      )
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
  theme: {
    dark: 'Sombre',
    label: 'Thème',
    light: 'Clair',
    system: 'Système'
  }
})
