import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import plugin from '@quadriviumpress/myst-media/audio.mjs';

test('the shared player resolves a chapter example and its print figure', () => {
  const audio = plugin.directives.find(item => item.name === 'audio');
  const [figure] = audio.run({ arg: 'ch05-sine', options: {}, body: [] }, null);
  const image = figure.children.find(child => child.type === 'image');
  const player = figure.children.find(child => child.type === 'iframe');
  const [page, hash] = player.src.split('#');
  const base = (process.env.BASE_URL || '').replace(/\/+$/, '');
  assert.equal(page, base + '/audio-player.html');
  assert.equal(new URLSearchParams(hash).get('src'), base + '/audio/ch05-sine.mp3');
  assert.equal(image.url, '/images/ch05-sine.svg');
  for (const file of ['audio-player.html', 'audio/ch05-sine.mp3', image.url.slice(1)]) {
    assert.ok(statSync(file).size, file);
  }
});
