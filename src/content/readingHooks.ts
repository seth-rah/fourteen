import type { TileType } from '../engine/tiles';
import type { Text } from './types';

/** A picture to remember for every tile that does not explain itself. */
export const readingHooks: Record<TileType, Text> = {
  '1m': { en: 'One line.', de: 'Ein Strich.' },
  '2m': { en: 'Two lines.', de: 'Zwei Striche.' },
  '3m': { en: 'Three lines.', de: 'Drei Striche.' },
  '4m': { en: 'A window with two curtains.', de: 'Ein Fenster mit zwei Vorhängen.' },
  '5m': {
    en: 'A person leaning on an angular 5.',
    de: 'Eine Person, die sich an eine eckige 5 lehnt.',
  },
  '6m': { en: 'A hat on two legs.', de: 'Ein Hut auf zwei Beinen.' },
  '7m': { en: 'A 7 turned upside down.', de: 'Eine 7, die auf dem Kopf steht.' },
  '8m': { en: 'Two strokes falling apart.', de: 'Zwei Striche, die auseinanderfallen.' },
  '9m': { en: 'A 9 kicking its leg out.', de: 'Eine 9, die ihr Bein ausstreckt.' },
  '1p': { en: 'One big circle.', de: 'Ein großer Kreis.' },
  '2p': { en: 'Two circles, one above the other.', de: 'Zwei Kreise übereinander.' },
  '3p': { en: 'Three circles in a diagonal.', de: 'Drei Kreise in einer schrägen Linie.' },
  '4p': { en: 'Four corners.', de: 'Vier Ecken.' },
  '5p': {
    en: 'Four corners and a middle, like on a die.',
    de: 'Vier Ecken und eine Mitte, wie auf einem Würfel.',
  },
  '6p': { en: 'Two on top, four below.', de: 'Zwei oben, vier unten.' },
  '7p': { en: 'A diagonal of three over four.', de: 'Drei schräg angeordnete über vier weiteren.' },
  '8p': { en: 'Two full columns of four.', de: 'Zwei volle Spalten mit je vier.' },
  '9p': { en: 'Three full rows of three.', de: 'Drei volle Reihen mit je drei.' },
  '1s': { en: 'The only one with a bird.', de: 'Der einzige Stein mit einem Vogel.' },
  '2s': { en: 'Two sticks, one above the other.', de: 'Zwei Stäbe übereinander.' },
  '3s': { en: 'One on top, two below.', de: 'Einer oben, zwei unten.' },
  '4s': { en: 'Four sticks in the corners.', de: 'Vier Stäbe in den Ecken.' },
  '5s': { en: 'Four corners and a red middle.', de: 'Vier Ecken und eine rote Mitte.' },
  '6s': { en: 'Two rows of three, all green.', de: 'Zwei Reihen mit je drei, alle grün.' },
  '7s': { en: 'Six green ones with a red one on top.', de: 'Sechs grüne, oben ein roter.' },
  '8s': { en: 'An M standing on a W.', de: 'Ein M, das auf einem W steht.' },
  '9s': { en: 'Three columns, the middle one is red.', de: 'Drei Spalten, die mittlere ist rot.' },
  '1z': {
    en: 'The sun rising behind a tree. It rises in the East.',
    de: 'Die Sonne hinter einem Baum. Sie geht im Osten auf.',
  },
  '2z': {
    en: 'A house with an antenna and a small ¥ inside.',
    de: 'Ein Haus mit Antenne und einem kleinen ¥ darin.',
  },
  '3z': {
    en: 'A box on two legs, like a Western saloon table.',
    de: 'Ein Kasten auf zwei Beinen, wie ein Tisch in einem Western.',
  },
  '4z': {
    en: 'Two people sitting back to back in the cold North.',
    de: 'Zwei Menschen, die im kalten Norden Rücken an Rücken sitzen.',
  },
  '5z': { en: 'Completely blank. White.', de: 'Vollständig leer, also weiß.' },
  '6z': { en: 'The only green character.', de: 'Das einzige grüne Schriftzeichen.' },
  '7z': {
    en: 'A red arrow through the middle of a target.',
    de: 'Ein roter Pfeil mitten durch eine Zielscheibe.',
  },
};
