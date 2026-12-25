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
  '4p': { en: 'Four circles in the corners.', de: 'Vier Kreise in den Ecken.' },
  '5p': {
    en: 'Four circles in the corners and a circle in the middle, like on a die.',
    de: 'Vier Kreise in den Ecken und ein Kreis in der Mitte, wie auf einem Würfel.',
  },
  '6p': {
    en: 'Two circles on top, four circles below.',
    de: 'Zwei Kreise oben, vier Kreise unten.',
  },
  '7p': {
    en: 'Three circles in a diagonal above four more circles.',
    de: 'Drei schräg angeordnete Kreise über vier weiteren Kreisen.',
  },
  '8p': { en: 'Two columns of four circles.', de: 'Zwei Spalten mit je vier Kreisen.' },
  '9p': { en: 'Three rows of three circles.', de: 'Drei Reihen mit je drei Kreisen.' },
  '1s': { en: 'The only Sou tile with a bird.', de: 'Der einzige Sou-Stein mit einem Vogel.' },
  '2s': { en: 'Two sticks, one above the other.', de: 'Zwei Stäbe übereinander.' },
  '3s': { en: 'One stick on top, two sticks below.', de: 'Ein Stab oben, zwei Stäbe unten.' },
  '4s': { en: 'Four sticks in the corners.', de: 'Vier Stäbe in den Ecken.' },
  '5s': {
    en: 'Four green sticks in the corners and a red stick in the middle.',
    de: 'Vier grüne Stäbe in den Ecken und ein roter Stab in der Mitte.',
  },
  '6s': { en: 'Two rows of three green sticks.', de: 'Zwei Reihen mit je drei grünen Stäben.' },
  '7s': {
    en: 'Six green sticks with a red stick on top.',
    de: 'Sechs grüne Stäbe, oben ein roter Stab.',
  },
  '8s': { en: 'An M standing on a W.', de: 'Ein M, das auf einem W steht.' },
  '9s': {
    en: 'Three columns of sticks, and the middle column is red.',
    de: 'Drei Spalten aus Stäben, die mittlere Spalte ist rot.',
  },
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
  '5z': {
    en: 'Completely blank, just a white tile.',
    de: 'Vollständig leer, einfach ein weißer Stein.',
  },
  '6z': { en: 'The only green character.', de: 'Das einzige grüne Schriftzeichen.' },
  '7z': {
    en: 'A red arrow through the middle of a target.',
    de: 'Ein roter Pfeil mitten durch eine Zielscheibe.',
  },
};
