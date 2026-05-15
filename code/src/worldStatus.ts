export interface EonetEvent {
  id: string;
  title: string;
  categories: Array<{ title: string }>;
  geometry: Array<{ date: string }>;
}

export interface EonetEventsResponse {
  events: EonetEvent[];
}

export interface WorldStatus {
  generatedAt: string;
  totalEvents: number;
  categories: Record<string, number>;
}

export const EONET_OPEN_EVENTS_API =
  'https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=200&utm_source=openai';

export function summarizeEvents(events: EonetEvent[]): WorldStatus {
  const categories: Record<string, number> = {};

  for (const event of events) {
    for (const category of event.categories) {
      categories[category.title] = (categories[category.title] ?? 0) + 1;
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    totalEvents: events.length,
    categories,
  };
}

export async function fetchWorldStatus(fetchImpl: typeof fetch = fetch): Promise<WorldStatus> {
  const response = await fetchImpl(EONET_OPEN_EVENTS_API);

  if (!response.ok) {
    throw new Error(`Unable to fetch EONET events (${response.status})`);
  }

  const body = (await response.json()) as EonetEventsResponse;
  return summarizeEvents(body.events);
}

export function renderWorldStatusPage(status: WorldStatus): string {
  const categoryRows = Object.entries(status.categories)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, count]) => `<li><strong>${name}</strong>: ${count}</li>`)
    .join('');

  return [
    '<h1>World Natural Events Status</h1>',
    `<p>Generated at: ${status.generatedAt}</p>`,
    `<p>Open events tracked: ${status.totalEvents}</p>`,
    '<h2>Events by category</h2>',
    `<ul>${categoryRows}</ul>`,
  ].join('');
}
