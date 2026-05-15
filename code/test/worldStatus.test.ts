import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderWorldStatusPage, summarizeEvents } from '../src/worldStatus.js';

test('summarizeEvents aggregates categories and total count', () => {
  const status = summarizeEvents([
    {
      id: 'EONET_1',
      title: 'Wildfire A',
      categories: [{ title: 'Wildfires' }],
      geometry: [{ date: '2026-05-01T00:00:00Z' }],
    },
    {
      id: 'EONET_2',
      title: 'Storm B',
      categories: [{ title: 'Severe Storms' }, { title: 'Wildfires' }],
      geometry: [{ date: '2026-05-02T00:00:00Z' }],
    },
  ]);

  assert.equal(status.totalEvents, 2);
  assert.equal(status.categories.Wildfires, 2);
  assert.equal(status.categories['Severe Storms'], 1);
});

test('renderWorldStatusPage includes totals and category rows', () => {
  const html = renderWorldStatusPage({
    generatedAt: '2026-05-15T00:00:00.000Z',
    totalEvents: 3,
    categories: {
      Wildfires: 2,
      Volcanoes: 1,
    },
  });

  assert.match(html, /Open events tracked: 3/);
  assert.match(html, /Wildfires<\/strong>: 2/);
  assert.match(html, /Volcanoes<\/strong>: 1/);
});
