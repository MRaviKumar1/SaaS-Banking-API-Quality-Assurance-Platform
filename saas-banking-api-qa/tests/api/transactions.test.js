const request = require('supertest');
const base = process.env.BASE_URL || 'http://localhost:4000';

describe('Transactions API', () => {
  test('GET /api/accounts/:id/transactions returns array', async () => {
    const res = await request(base).get('/api/accounts/12345/transactions');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
