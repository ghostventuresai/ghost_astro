import assert from 'node:assert';
import { test } from 'node:test';
import { loadFixture, type Fixture } from './test-utils.ts';

test.describe('React 19 SSR integration', () => {
	let fixture: Fixture;

	test.before(async () => {
		fixture = await loadFixture({
			root: new URL('./fixtures/react-19-preloads/', import.meta.url),
		});
		await fixture.build();
	});

	test('should strip preloads to prevent invalid HTML inside astro-islands', async () => {
		const html = await fixture.readFile('/index.html');
		const islandPattern = /<astro-island[^>]*>([\s\S]*?)<\/astro-island>/;
		const match = islandPattern.exec(html);
		const island = match ? match[1] : '';

		assert.ok(!island.includes('rel="preload"'), 'React 19: preloads should be stripped');
		assert.ok(island.includes('<img'), 'Component content should be preserved');
	});

	test('should preserve user-defined stylesheet links in React components', async () => {
		const html = await fixture.readFile('/stylesheet/index.html');
		assert.ok(
			html.includes('rel="stylesheet"'),
			'User-defined <link rel="stylesheet"> should be preserved',
		);
		assert.ok(html.includes('href="/css/style.css"'), 'Stylesheet href should be preserved');
	});
});
