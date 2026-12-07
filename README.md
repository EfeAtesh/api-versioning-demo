# Backward-Compatible API Responses

The old client expects the `status` field to be a string. V1 preserves that field and adds details in `statusDetail`. V2 returns the same information as an object. The test verifies the old client and both API contracts over HTTP.

## Run

Node.js 24 or later is sufficient. No external packages are required.

```bash
npm test
npm start
curl http://localhost:3000/v1/orders/42
curl http://localhost:3000/v2/orders/42
```

Run `npm test` for automated verification.
