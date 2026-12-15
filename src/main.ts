import { mount } from 'svelte';
import App from './App.svelte';
import { adoptLanguageFromLink } from './app/language.svelte';
import './app.css';

adoptLanguageFromLink();
mount(App, { target: document.getElementById('app')! });

if (import.meta.env.PROD) {
  void navigator.serviceWorker?.register(`${import.meta.env.BASE_URL}sw.js`);
}
