import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'scissors-website',
		compatibilityDate: '2026-07-01',
		compatibilityFlags: ['nodejs_compat'],
	},
});
