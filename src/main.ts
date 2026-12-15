import { mount } from 'svelte';
import App from './App.svelte';
import { adoptLanguageFromLink } from './app/language.svelte';
import './app.css';

adoptLanguageFromLink();
mount(App, { target: document.getElementById('app')! });
