import { saveWorldStatusSnapshot } from './db.js';
import { fetchWorldStatus, renderWorldStatusPage } from './worldStatus.js';

async function run(): Promise<void> {
  const status = await fetchWorldStatus();
  await saveWorldStatusSnapshot(status);
  console.log(renderWorldStatusPage(status));
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
