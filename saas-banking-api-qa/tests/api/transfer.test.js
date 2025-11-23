const request = require('supertest');
const base = process.env.BASE_URL || 'http://localhost:4000';

describe('Transfer API', () => {
  test('Successful transfer reduces and increases balances', async () => {
    // Get initial balances
    const a1 = await request(base).get('/api/accounts/12345');
    const a2 = await request(base).get('/api/accounts/67890');
    const amt = 100;
    const res = await request(base).post('/api/transfer').send({ from: '12345', to: '67890', amount: amt });
    expect(res.status).toBe(200);
    const na1 = await request(base).get('/api/accounts/12345');
    const na2 = await request(base).get('/api/accounts/67890');
    expect(na1.body.balance).toBe(a1.body.balance - amt);
    expect(na2.body.balance).toBe(a2.body.balance + amt);
  });

  test('Transfer with insufficient funds returns 400', async () => {
    const res = await request(base).post('/api/transfer').send({ from: '67890', to: '12345', amount: 999999 });
    expect(res.status).toBe(400);
  });

  test('Invalid payload returns 400', async () => {
    const res = await request(base).post('/api/transfer').send({ from: '12345', to: '67890', amount: -10 });
    expect(res.status).toBe(400);
  });
});
