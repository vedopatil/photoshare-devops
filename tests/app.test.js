
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const app = require('../app/server.js');

let server;
let BASE_URL;

before(async () => {
    server = app.listen(0, '127.0.0.1');

    await new Promise(resolve => {
        server.once('listening', resolve);
    });

    BASE_URL = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close(error => {
            if (error) reject(error);
            else resolve();
        });
    });
});

test('Homepage should return HTTP 200', async () => {
    const response = await fetch(BASE_URL);
    assert.strictEqual(response.status, 200);
});

test('Health endpoint should return HTTP 200', async () => {
    const response = await fetch(`${BASE_URL}/health`);
    assert.strictEqual(response.status, 200);
});

test('Health endpoint should return correct application status', async () => {
    const response = await fetch(`${BASE_URL}/health`);
    const data = await response.json();

    assert.strictEqual(data.status, 'OK');
    assert.strictEqual(data.application, 'Photoshare');
});
