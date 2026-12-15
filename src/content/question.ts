import type { Text } from './types';

/** An answer is either a set of tiles in notation or a short text. */
export type Option = { tiles: string } | { label: Text };
