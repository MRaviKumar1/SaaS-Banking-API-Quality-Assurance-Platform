const express = require('express');
const app = express();
app.use(express.json());

let accounts = {
  "12345": { accountId: "12345", balance: 1000 },
  "67890": { accountId: "67890", balance: 500 }
};

app.get('/api/accounts', (req, res) => {
  res.json(Object.values(accounts));
});

app.get('/api/accounts/:id', (req, res) => {
  const acc = accounts[req.params.id];
  if (!acc) return res.status(404).json({ error: 'Account not found' });
  res.json(acc);
});

app.get('/api/accounts/:id/transactions', (req, res) => {
  // return sample transactions
  const tx = [
    { id: "t1", amount: -50, description: "Grocery", date: "2025-11-01" },
    { id: "t2", amount: 200, description: "Salary", date: "2025-10-28" }
  ];
  res.json(tx);
});

app.post('/api/transfer', (req, res) => {
  const { from, to, amount } = req.body;
  if (!from || !to || typeof amount !== 'number') return res.status(400).json({ error: 'Invalid payload' });
  if (!accounts[from] || !accounts[to]) return res.status(404).json({ error: 'Account not found' });
  if (amount <= 0) return res.status(400).json({ error: 'Invalid amount' });
  if (accounts[from].balance < amount) return res.status(400).json({ error: 'Insufficient funds' });
  accounts[from].balance -= amount;
  accounts[to].balance += amount;
  return res.json({ status: 'success', from: accounts[from], to: accounts[to] });
});

const PORT = process.env.MOCK_PORT || 4000;
app.listen(PORT, () => console.log(`Mock server running on http://localhost:${PORT}`));
