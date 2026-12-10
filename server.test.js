

const http = require("http");
const app = require("./server.js");

describe('GET /health', () => {
  test('returns 200 and status ok', async () => {
    const res = await http.request(app).get('/health');

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

