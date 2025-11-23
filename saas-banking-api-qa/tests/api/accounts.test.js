const request = require('supertest');
const base = process.env.BASE_URL || 'http://localhost:4000';

describe('Accounts API', () => {
  test('GET /api/accounts returns list', async () => {
    const res = await request(base).get('/api/accounts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/accounts/:id returns account', async () => {
    const res = await request(base).get('/api/accounts/12345');
    expect(res.status).toBe(200);
    expect(res.body.accountId).toBe('12345');
  });

  test('GET non-existent account returns 404', async () => {
    const res = await request(base).get('/api/accounts/00000');
    expect(res.status).toBe(404);
  });
});
