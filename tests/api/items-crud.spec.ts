import { test, expect } from '@playwright/test';
import { getConfig } from '../../src/utils/config';

/**
 * Migrated from RestAssured tests:
 * Original Java source: TODO update with exact path (e.g., ItemsApiTests.java)
 *
 * Example CRUD flow against a generic /api/items endpoint.
 * Adjust paths and payloads to your real API.
 */

test.describe('API - Items CRUD', () => {
  test('create, read, update, delete item', async ({ request }) => {
    const cfg = getConfig();

    // Create
    const createRes = await request.post('/api/items', {
      data: { name: 'Widget', price: 9.99 }
    });
    expect(createRes.ok()).toBeTruthy();
    const created = await createRes.json();
    expect(created.id).toBeDefined();

    const id = created.id;

    // Read
    const getRes = await request.get(`/api/items/${id}`);
    expect(getRes.ok()).toBeTruthy();
    const fetched = await getRes.json();
    expect(fetched.name).toBe('Widget');

    // Update
    const updateRes = await request.patch(`/api/items/${id}`, {
      data: { price: 12.5 }
    });
    expect(updateRes.ok()).toBeTruthy();
    const updated = await updateRes.json();
    expect(updated.price).toBe(12.5);

    // Delete
    const delRes = await request.delete(`/api/items/${id}`);
    expect(delRes.ok()).toBeTruthy();

    // Verify deleted
    const getDeleted = await request.get(`/api/items/${id}`);
    expect(getDeleted.status()).toBeGreaterThanOrEqual(400);
  });
});