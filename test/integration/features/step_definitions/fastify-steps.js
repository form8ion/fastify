import assert from 'node:assert';
import {Then} from '@cucumber/cucumber';

Then('dependencies should be defined for a fastify server', async function () {
  assert.equal(this.result.dependencies.javascript.production.includes('fastify'), true);
});
