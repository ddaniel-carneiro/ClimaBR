/// <reference types="jest" />
import request from 'supertest';
import app from '../server/src/app';

describe('Cidades Endpoints', () => {
  it('deve retornar 400 para UF inválida', async () => {
    const response = await request(app)
      .get('/api/v1/cidades/XYZ');

    expect(response.status).toBe(400);
  });

  it('deve retornar lista de cidades com limite padrão', async () => {
    const response = await request(app)
      .get('/api/v1/cidades/SP');

    expect([200, 503]).toContain(response.status);
    if (response.status === 200) {
      expect(response.body).toHaveProperty('cidades');
      expect(Array.isArray(response.body.cidades)).toBe(true);
    }
  });

  it('deve respeitar limite customizado', async () => {
    const response = await request(app)
      .get('/api/v1/cidades/MG')
      .query({ limite: 10 });

    expect([200, 503]).toContain(response.status);
    if (response.status === 200) {
      expect(response.body.cidades.length).toBeLessThanOrEqual(10);
    }
  });

  it('deve retornar 400 para limite inválido', async () => {
    const response = await request(app)
      .get('/api/v1/cidades/SP')
      .query({ limite: 500 });

    expect(response.status).toBe(400);
  });
});
