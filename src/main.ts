import { mount } from 'svelte';
import App from './App.svelte';
import { adoptLanguageFromLink } from './app/language.svelte';
import { route } from './app/router.svelte';
import { keepUpToDate } from './app/updates';
import './app.css';

adoptLanguageFromLink();
mount(App, { target: document.getElementById('app')! });

const PAGES_WITHOUT_UNSAVED_STATE = ['home', 'dictionary', 'yaku', 'scoring', 'credits'];

if (import.meta.env.PROD && navigator.serviceWorker) {
  keepUpToDate(navigator.serviceWorker, `${import.meta.env.BASE_URL}sw.js`, {
    isBusy: () => !PAGES_WITHOUT_UNSAVED_STATE.includes(route.section),
    reload: () => location.reload(),
  });
}
