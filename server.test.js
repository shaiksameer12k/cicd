

const request  = require("supertest");
const app = require("./server.js");

describe('GET /health', () => {
  test('returns 200 and status ok', async () => {
    const res = await request(app).get('/health');

    console.log(res._body)

    expect(res.statusCode).toBe(200);
    expect(res._body.status).toBe('ok');
  });
});

