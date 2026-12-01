const request = require('supertest');
process.env.PORT = '3000';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/shipnow-test';
process.env.NODE_ENV = 'test';

const app = require('../src/app');

describe('API routes', () => {
  test('GET /health responde ok', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /api/products/:id valida el ObjectId', async () => {
    const response = await request(app).get('/api/products/no-valido');
    expect(response.status).toBe(400);
  });

  test('GET /api/users/:id valida el ObjectId', async () => {
    const response = await request(app).get('/api/users/no-valido');
    expect(response.status).toBe(400);
  });

  test('ruta desconocida responde 404', async () => {
    const response = await request(app).get('/ruta-inexistente');
    expect(response.status).toBe(404);
  });
});
