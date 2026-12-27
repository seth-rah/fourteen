import type { Text } from './types';

/** `own` speaks to the player, `other` names another player as `{who}`. */
export interface DealerStory {
  own: Text;
  other: Text;
}

const dealerStories = {
  dealerWon: {
    own: {
      en: 'You won as the [[dealer|dealer]], so you stay dealer. Dealers also get one and a half times the points when they win.',
      de: 'Du hast als [[dealer|Geber]] gewonnen und bleibst deshalb Geber. Für einen Sieg erhält der Geber das Anderthalbfache der Punkte.',
    },
    other: {
      en: '{who} won as the [[dealer|dealer]] and stays dealer. Dealers also get one and a half times the points when they win.',
      de: '{who} hat als [[dealer|Geber]] gewonnen und bleibt deshalb Geber. Für einen Sieg erhält der Geber das Anderthalbfache der Punkte.',
    },
  },
  dealerReady: {
    own: {
      en: 'You stay [[dealer|dealer]], because you were in Tenpai when the wall ran out.',
      de: 'Du bleibst [[dealer|Geber]], weil du beim Unentschieden in Tenpai warst.',
    },
    other: {
      en: '{who} stays [[dealer|dealer]], because they were in Tenpai when the wall ran out.',
      de: '{who} bleibt [[dealer|Geber]], weil er beim Unentschieden in Tenpai war.',
    },
  },
  handReplayed: {
    own: {
      en: 'Nobody won, so you’ll play this hand again with new tiles. You’re still the [[dealer|dealer]].',
      de: 'Niemand hat gewonnen, deshalb wird diese Hand mit neuen Steinen wiederholt. Du bleibst [[dealer|Geber]].',
    },
    other: {
      en: 'Nobody won, so you’ll play this hand again with new tiles. {who} is still the [[dealer|dealer]].',
      de: 'Niemand hat gewonnen, deshalb wird diese Hand mit neuen Steinen wiederholt. {who} bleibt [[dealer|Geber]].',
    },
  },
  dealerChanges: {
    own: {
      en: 'You’re the [[dealer|dealer]] now. Dealers stay dealer if they win, or if they’re in Tenpai when the wall runs out.',
      de: 'Du bist jetzt [[dealer|Geber]]. Der Geber wechselt, wenn er nicht gewinnt und auch beim Unentschieden nicht in Tenpai ist.',
    },
    other: {
      en: '{who} is the [[dealer|dealer]] now. Dealers stay dealer if they win, or if they’re in Tenpai when the wall runs out.',
      de: '{who} ist jetzt [[dealer|Geber]]. Der Geber wechselt, wenn er nicht gewinnt und auch beim Unentschieden nicht in Tenpai ist.',
    },
  },
} satisfies Record<string, DealerStory>;

/** Explains after a hand who is dealer next and what Honba does. */
export const nextHandTexts = {
  ...dealerStories,
  title: { en: 'What happens next', de: 'So geht es weiter' },
  tenpaiPayments: {
    en: 'When the wall runs out and nobody has won, the players who weren’t in [[tenpai]] pay {points} points in total to the players who were.',
    de: 'Bei einem Unentschieden zahlen die Spieler ohne [[tenpai]] zusammen {points} Punkte an die Spieler in Tenpai.',
  },
  honbaUp: {
    en: 'The [[honba]] counter goes up to {n}, so whoever wins next gets {points} extra points.',
    de: 'Der Zähler [[honba]] steigt auf {n}. Wer die nächste Hand gewinnt, erhält {points} Punkte zusätzlich.',
  },
  honbaReset: {
    en: 'The [[honba]] counter goes back to 0, because someone other than the dealer won.',
    de: 'Der Zähler [[honba]] geht auf 0 zurück, weil ein anderer Spieler als der Geber gewonnen hat.',
  },
  southRound: {
    en: 'Nobody has {target} points, so you keep playing in the South round. The game ends as soon as someone has {target} points after a hand.',
    de: 'Niemand hat {target} Punkte, deshalb folgt die Südrunde. Die Partie endet, sobald ein Spieler nach einer Hand {target} Punkte hat.',
  },
};
