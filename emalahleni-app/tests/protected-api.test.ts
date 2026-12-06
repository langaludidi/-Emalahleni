import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPair, SignJWT } from 'jose';
import { actorFrom } from '../src/auth';
import { createHandler, type Env } from '../src/worker';

const project = '/api/projects/00000000-0000-4000-8000-000000000001';
const application = project + '/applications/00000000-0000-4000-8000-000000000002';
const evidence = application + '/evidence/00000000-0000-4000-8000-000000000003';

test('protected API denies anonymous and expired sessions before database or storage access', async () => {
  const issuer = 'https://synthetic-auth.example.invalid';
  const { privateKey, publicKey } = await generateKeyPair('EdDSA');
  const now = Math.floor(Date.now() / 1000);
  const expired = await new SignJWT({})
    .setProtectedHeader({ alg: 'EdDSA' })
    .setIssuer(issuer)
    .setSubject('synthetic-officer')
    .setIssuedAt(now - 120)
    .setExpirationTime(now - 60)
    .sign(privateKey);
  const handle = createHandler((request, config) => actorFrom(request, config, async () => publicKey));
  const env: Env = {
    ENABLE_CASE_API: 'true',
    DATABASE_URL: 'must-not-reach-database',
    FORM_ENCRYPTION_KEY: 'must-not-reach-encryption',
    NEON_AUTH_BASE_URL: issuer,
    NEON_AUTH_JWKS_URL: issuer + '/jwks',
  };
  const operations = [
    ['GET', application],
    ['PUT', application],
    ['GET', application + '/dohs'],
    ['PUT', application + '/dohs/IDENTITY'],
    ['GET', application + '/export'],
    ['GET', evidence + '/download'],
    ['PUT', evidence + '/upload'],
    ['PUT', evidence + '/review'],
  ];

  const sessions = [new Headers(), new Headers({ Authorization: 'Bearer ' + expired })];
  for (const [method, path] of operations) {
    for (const headers of sessions) {
      const response = await handle(new Request(issuer + path, { method, headers }), env);
      assert.equal(response.status, 401, method + ' ' + path);
      assert.equal(response.headers.get('Cache-Control'), 'no-store');
      assert.deepEqual(await response.json(), { error: 'UNAUTHENTICATED' });
    }
  }
});
