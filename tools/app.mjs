// Where the app's own repository is: the folder given after a command, APP_DIR, or the one beside this. A folder without
// the plugin contract is another program's, or a copy too old to read.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const places = [process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '', process.env.APP_DIR ?? '', '../open-cinecheck', '../open-cinecheck-clean'].filter(Boolean);
export const APP = places.map((p) => resolve(p)).find((p) => existsSync(`${p}/src/lib/plugin-api.md`));
if (!APP) throw new Error(`The app's repository isn't in ${places.join(' or ')}. Name its folder after the command.`);
