import { mount } from 'svelte';
import { adoptLanguageFromLink } from '../../app/language.svelte';
import { keepUpToDate } from '../../app/updates';
import '../../app.css';
import FirstNight from './FirstNight.svelte';

adoptLanguageFromLink();
mount(FirstNight, { target: document.getElementById('app')! });

/** Only someone who already uses the app has a stored copy of this page that can grow old. */
if (navigator.serviceWorker?.controller) {
  keepUpToDate(navigator.serviceWorker, `${import.meta.env.BASE_URL}sw.js`, {
    isBusy: () => navigator.userActivation.hasBeenActive,
    reload: () => location.reload(),
  });
}
