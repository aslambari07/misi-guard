import { resetSnapshot } from '../src/lib/store';

const snapshot = resetSnapshot();
console.log(`Seeded ${snapshot.assets.length} assets, ${snapshot.services.length} services, ${snapshot.dependencies.length} dependencies, and ${snapshot.scenarios.length} prepared scenarios.`);
