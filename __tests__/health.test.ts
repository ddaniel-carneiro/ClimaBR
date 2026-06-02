/// <reference types="jest" />
import request from 'supertest';
import app from '../server/src/app';

describe('Health Endpoint', () => {
  it('deve retornar status healthy', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('versao', '1.0.0');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('timestamp deve ser válido ISO', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    const timestamp = new Date(response.body.timestamp);
    expect(timestamp).toBeInstanceOf(Date);
    expect(timestamp.getTime()).not.toBeNaN();
  });
});
