import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		sveltekit({
			adapter: adapter({
				fallback: 'index.html'
			}),
			preprocess: vitePreprocess(),
			prerender: { entries: [] }
		})
	]
};

export default config;
