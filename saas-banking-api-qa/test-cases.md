# API Test Cases (Sample)

1. GET /api/accounts -> 200 + JSON array
2. GET /api/accounts/:id (valid) -> 200 + account object
3. GET /api/accounts/:id (invalid) -> 404
4. GET /api/accounts/:id/transactions -> 200 + array
5. POST /api/transfer (valid) -> 200 success + updated balances
6. POST /api/transfer (insufficient funds) -> 400 + error
7. POST /api/transfer (invalid amount) -> 400
