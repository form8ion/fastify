import deepmerge from 'deepmerge';

import {it, describe, expect, vi} from 'vitest';
import {when} from 'vitest-when';
import any from '@travi/any';

import {scaffold as scaffoldTesting} from './testing/index.js';
import scaffold from './scaffolder.js';

vi.mock('deepmerge');
vi.mock('./testing/index.js');

describe('fastify scaffolder', () => {
  it('should define dependencies needed for a fastify server', async () => {
    const projectRoot = any.string();
    const tests = any.simpleObject();
    const testingResults = any.simpleObject();
    const mergedResults = any.simpleObject();
    when(scaffoldTesting).calledWith({projectRoot, tests}).thenResolve(testingResults);
    when(deepmerge)
      .calledWith(testingResults, {dependencies: {javascript: {production: ['fastify']}}})
      .thenReturn(mergedResults);

    expect(await scaffold({projectRoot, tests})).toEqual(mergedResults);
  });
});
