// #### Import
// remark-usage-ignore-next 2
import {resolve} from 'node:path';
import stubbedFs from 'mock-fs';
import {scaffold} from './lib/index.js';

// remark-usage-ignore-next 4
stubbedFs({
  node_modules: stubbedFs.load(resolve('node_modules')),
  'package.json': JSON.stringify({name: 'example-project'})
});

// #### Execute

(async () => {
  await scaffold({projectRoot: process.cwd(), tests: {integration: true}});
})();
