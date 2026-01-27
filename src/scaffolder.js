import deepmerge from 'deepmerge';

import {scaffold as scaffoldTesting} from './testing/index.js';

export default async function scaffold({projectRoot, tests}) {
  return deepmerge(
    await scaffoldTesting({projectRoot, tests}),
    {dependencies: {javascript: {production: ['fastify']}}}
  );
}
