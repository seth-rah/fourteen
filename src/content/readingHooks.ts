import type { TileType } from '../engine/tiles';
import type { Text } from './types';

/** A picture to remember for every tile that does not explain itself. */
export const readingHooks: Record<TileType, Text> = {
  '1m': { en: 'One line.', de: 'Ein Strich.' },
  '2m': { en: 'Two lines.', de: 'Zwei Striche.' },
  '3m': { en: 'Three lines.', de: 'Drei Striche.' },
  '4m': { en: 'Four vertical lines.', de: 'Vier senkrechte Linien.' },
  '5m': {
    en: 'A normal 5 on the right, with a lot of extra lines around it.',
    de: 'Rechts eine normale 5, umgeben von vielen weiteren Linien.',
  },
  '6m': {
    en: 'A person with a head, two arms and two legs.',
    de: 'Eine Person mit Kopf, zwei Armen und zwei Beinen.',
  },
  '7m': {
    en: 'The top right part looks like a 7 that was flipped and laid on its side.',
    de: 'Der Teil oben rechts sieht aus wie eine gespiegelte 7, die auf der Seite liegt.',
  },
  '8m': { en: 'Two strokes falling apart.', de: 'Zwei Striche, die auseinanderfallen.' },
  '9m': {
    en: 'A fish hook. If you close the hook in your head, it looks like an upside-down 9.',
    de: 'Ein Angelhaken. Schließt du den Haken in Gedanken, sieht er aus wie eine 9, die auf dem Kopf steht.',
  },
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
    en: 'A rocket taking off, with two fins and a flame below. It goes up, like the sun in the East.',
    de: 'Eine Rakete beim Start, mit zwei Flossen und einer Flamme darunter. Sie steigt auf wie die Sonne im Osten.',
  },
  '2z': {
    en: 'An arrow pointing down, to where South is on a map.',
    de: 'Ein Pfeil, der nach unten zeigt. Dort liegt auf einer Landkarte der Süden.',
  },
  '3z': { en: 'A harp with its strings.', de: 'Eine Harfe mit ihren Saiten.' },
  '4z': {
    en: 'The antlers of a reindeer. Reindeer live in the far North.',
    de: 'Das Geweih eines Rentiers. Rentiere leben im hohen Norden.',
  },
  '5z': {
    en: 'Completely blank, just a white tile.',
    de: 'Vollständig leer, einfach ein weißer Stein.',
  },
  '6z': { en: 'The whole character is green.', de: 'Das ganze Schriftzeichen ist grün.' },
  '7z': { en: 'The whole character is red.', de: 'Das ganze Schriftzeichen ist rot.' },
};
