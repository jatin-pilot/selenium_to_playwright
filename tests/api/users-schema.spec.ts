import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import schema from '../../test-data/schemas/user.schema.json';

/**
 * Migrated from RestAssured + JSON schema validation:
 * Original Java source: TODO update with exact path (e.g., UsersApiSchemaTests.java)
 *
 * Validates response against JSON Schema using AJV.
 * Ensure tsconfig.json has `"resolveJsonModule": true`.
 */

const ajv = new Ajv({ allErrors: true });

test('GET /api/users/1 conforms to user schema', async ({ request }) => {
  const res = await request.get('/api/users/1');
  expect(res.ok()).toBeTruthy();

  const body = await res.json();
  const validate = ajv.compile(schema);
  const valid = validate(body);

  if (!valid) {
    // Include AJV error details
    const errors = JSON.stringify(validate.errors, null, 2);
    throw new Error(`Schema validation failed:\n${errors}`);
  }

  // Sanity checks
  expect(body.id).toBe(1);
  expect(typeof body.email).toBe('string');
});