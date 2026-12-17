import { MediaQuery } from 'svelte/reactivity';

/** Whether a list and its content fit next to each other. */
export const wideScreen = new MediaQuery('width >= 60rem');
