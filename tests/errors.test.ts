import { afterEach, describe, expect, it } from '@jest/globals';
import { z } from 'zod';
import { buildApp } from '../src/app.js';

describe('Respostas de erro', () => {
  const apps: ReturnType<typeof buildApp>[] = [];

  afterEach(async () => {
    await Promise.all(apps.map((app) => app.close()));
    apps.length = 0;
  });

  function createApp() {
    const app = buildApp();
    apps.push(app);
    return app;
  }

  it('retorna uma resposta consistente para rota inexistente', async () => {
    const response = await createApp().inject('/nao-existe');

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({
      code: 'NOT_FOUND',
      message: 'Rota não encontrada.',
    });
  });

  it('rejeita uma entrada inválida por Zod com status 400', async () => {
    const app = createApp();
    app.post(
      '/validation-test',
      { schema: { body: z.object({ quantity: z.number().int().positive() }) } },
      async (request) => request.body,
    );

    const response = await app.inject({
      method: 'POST',
      url: '/validation-test',
      payload: { quantity: -1 },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      code: 'REQUEST_ERROR',
      message: 'Não foi possível processar a solicitação.',
    });
  });

  it('não expõe detalhes internos de um erro inesperado', async () => {
    const app = createApp();
    app.get('/error-test', async () => {
      throw new Error('Detalhe interno que não deve ser retornado');
    });

    const response = await app.inject('/error-test');

    expect(response.statusCode).toBe(500);
    expect(response.json()).toEqual({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Erro interno do servidor.',
    });
  });
});
