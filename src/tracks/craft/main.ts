import { mount } from 'svelte';
import { adoptLanguageFromLink } from '../../app/language.svelte';
import '../../app.css';
import FirstNight from './FirstNight.svelte';

adoptLanguageFromLink();
mount(FirstNight, { target: document.getElementById('app')! });
