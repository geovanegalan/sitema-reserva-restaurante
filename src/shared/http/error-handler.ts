import type { FastifyInstance } from 'fastify';

export function registerErrorHandlers(app: FastifyInstance) {
  app.setNotFoundHandler((_request, reply) => {
    return reply.code(404).send({
      code: 'NOT_FOUND',
      message: 'Rota não encontrada.',
    });
  });

  app.setErrorHandler((error, request, reply) => {
    const statusCode =
      error instanceof Error && 'statusCode' in error
        ? error.statusCode
        : undefined;

    if (
      typeof statusCode === 'number' &&
      statusCode >= 400 &&
      statusCode < 500
    ) {
      return reply.code(statusCode).send({
        code: 'REQUEST_ERROR',
        message: 'Não foi possível processar a solicitação.',
      });
    }

    request.log.error({ err: error }, 'Erro inesperado ao processar solicitação.');

    return reply.code(500).send({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Erro interno do servidor.',
    });
  });
}
