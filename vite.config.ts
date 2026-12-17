import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

/** The prank page must not reveal the app behind it, so it never registers this for a new visitor. */
const offlineSupport = VitePWA({
  manifest: false,
  injectRegister: false,
  workbox: {
    globPatterns: ['**/*.{html,js,css,webp,png,webmanifest}'],
    globIgnores: ['craft-preview.png'],
    navigateFallbackDenylist: [/\/craft(\/|$)/],
    ignoreURLParametersMatching: [/^lang$/],
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
  },
});

export default defineConfig({
  base: '/fourteen/',
  plugins: [svelte(), svelteTesting(), offlineSupport],
  build: { rolldownOptions: { input: ['index.html', 'craft/index.html'] } },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    setupFiles: ['src/test-setup.ts'],
    testTimeout: 120_000,
  },
});
