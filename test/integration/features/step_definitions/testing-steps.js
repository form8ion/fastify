import assert from 'node:assert';
import {Given, Then} from '@cucumber/cucumber';

Given('the project will not be integration tested', async function () {
  this.integrationTested = false;
});

Given('the project will be integration tested', async function () {
  this.integrationTested = true;
});

Then('testing is not configured', async function () {
  assert.equal(this.result.scripts, undefined);
});

Then('testing is configured', async function () {
  assert.equal(
    this.result.scripts['test:integration:base'],
    'NODE_OPTIONS=--enable-source-maps DEBUG=any cucumber-js test/integration'
  );
});
