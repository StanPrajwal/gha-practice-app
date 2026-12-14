import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('API', () => {
  it('GET / returns greeting', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.message).toContain('Hello');
  });

  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /calc/add adds numbers', async () => {
    const res = await request(app).get('/calc/add?a=2&b=3');
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(5);
  });

  it('GET /calc/divide by zero returns 400', async () => {
    const res = await request(app).get('/calc/divide?a=1&b=0');
    expect(res.status).toBe(400);
  });

  it('GET /calc/unknown returns 400', async () => {
    const res = await request(app).get('/calc/power?a=2&b=3');
    expect(res.status).toBe(400);
  });
});
