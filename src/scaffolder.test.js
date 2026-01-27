import {it, describe, expect} from 'vitest';

import scaffold from './scaffolder.js';

describe('fastify scaffolder', () => {
  it('should define dependencies needed for a fastify server', async () => {
    const {dependencies: {javascript: {production}}} = await scaffold({});

    expect(production).toEqual(['fastify']);
  });
});
