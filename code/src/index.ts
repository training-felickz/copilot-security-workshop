import { fetchWorldStatus, renderWorldStatusPage } from './worldStatus.js';

async function init(): Promise<void> {
  const container = document.getElementById('app');
  if (!container) {
    return;
  }

  container.innerHTML = '<p>Loading current natural event status...</p>';

  try {
    const status = await fetchWorldStatus();
    container.innerHTML = renderWorldStatusPage(status);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    container.innerHTML = `<p>Failed to load world status: ${message}</p>`;
  }
}

void init();
