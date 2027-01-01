import assert from 'node:assert/strict';
import { Given, Then, When } from '@cucumber/cucumber';
import { projectStatus } from '../../../src/project-status.ts';

interface Context {
  deployed: string | null;
  latest: string;
  status: string;
}

Given('un proyecto con la versión {string} desplegada', function (this: Context, version: string) {
  this.deployed = version;
});

Given('un proyecto sin ninguna versión desplegada', function (this: Context) {
  this.deployed = null;
});

Given('cuya última versión es {string}', function (this: Context, version: string) {
  this.latest = version;
});

When('pido su estado', function (this: Context) {
  this.status = projectStatus({ deployed: this.deployed, latest: this.latest });
});

Then('el estado es {string}', function (this: Context, expected: string) {
  assert.equal(this.status, expected);
});
