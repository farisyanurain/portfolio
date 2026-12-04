import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicJs = path.join(root, 'public', 'js');
mkdirSync(publicJs, { recursive: true });
copyFileSync(path.join(root, 'js', 'app.js'), path.join(publicJs, 'app.js'));
