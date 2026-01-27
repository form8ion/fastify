import {scaffold as scaffoldCucumber} from '@form8ion/cucumber-scaffolder';

import {describe, it, expect, vi} from 'vitest';
import {when} from 'vitest-when';
import any from '@travi/any';

import scaffoldTesting from './scaffolder.js';

vi.mock('@form8ion/cucumber-scaffolder');

describe('testing scaffolder', () => {
  const projectRoot = any.string();

  it('should scaffold cucumber when the project is to be integration tested', async () => {
    const cucumberResults = any.simpleObject();
    when(scaffoldCucumber).calledWith({projectRoot}).thenResolve(cucumberResults);

    expect(await scaffoldTesting({projectRoot, tests: {integration: true}})).toEqual(cucumberResults);
  });

  it('should not scaffold cucumber when the project is not to be integration tested', async () => {
    expect(await scaffoldTesting({projectRoot, tests: {integration: false}})).toEqual({});
  });
});
