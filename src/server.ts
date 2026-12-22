import 'dotenv/config';
import { buildApp } from './app.js';
import { parseEnv } from './shared/config/env.js';

const env = parseEnv();
const app = buildApp({
  logger: {
    level: env.LOG_LEVEL,
    redact: ['req.headers.authorization', 'req.headers.cookie'],
  },
});

async function shutdown() {
  try {
    await app.close();
  } catch (error) {
    app.log.error(error, 'Erro ao encerrar a aplicação.');
    process.exitCode = 1;
  }
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error, 'Não foi possível iniciar a aplicação.');
  await app.close();
  process.exitCode = 1;
}
