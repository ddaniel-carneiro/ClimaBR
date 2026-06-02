/// <reference types="jest" />
import request from 'supertest';
import app from '../server/src/app';

describe('Clima Endpoints', () => {
  it('deve retornar 400 para nome de cidade inválido', async () => {
    const response = await request(app)
      .get('/api/v1/clima/ ')
      .query({ uf: 'CE' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('erro');
  });

  it('deve retornar 400 quando UF não é fornecida', async () => {
    const response = await request(app)
      .get('/api/v1/clima/Fortaleza');

    expect(response.status).toBe(400);
    expect(response.body.erro).toContain('UF obrigatória');
  });

  it('deve retornar 400 para UF inválida', async () => {
    const response = await request(app)
      .get('/api/v1/clima/Fortaleza')
      .query({ uf: 'XYZ' });

    expect(response.status).toBe(400);
  });

  it('deve retornar 404 para cidade não encontrada', async () => {
    const response = await request(app)
      .get('/api/v1/clima/CidadeInexistente123')
      .query({ uf: 'SP' });

    expect([404, 503]).toContain(response.status);
  });
});
