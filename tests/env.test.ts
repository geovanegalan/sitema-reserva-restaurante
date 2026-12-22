import { describe, expect, it } from '@jest/globals';
import { parseEnv } from '../src/shared/config/env.js';

describe('Configuração do ambiente', () => {
  it('usa os valores locais padrão quando não há configuração', () => {
    expect(parseEnv({})).toEqual({
      NODE_ENV: 'development',
      HOST: '127.0.0.1',
      PORT: 3333,
      LOG_LEVEL: 'info',
    });
  });

  it('converte uma porta válida informada como variável de ambiente', () => {
    expect(parseEnv({ PORT: '4000' }).PORT).toBe(4000);
  });

  it.each(['', 'abc', '0', '-1', '65536', '3333.5'])(
    'rejeita a porta inválida %j antes de iniciar o servidor',
    (port) => {
      expect(() => parseEnv({ PORT: port })).toThrow('PORT');
    },
  );

  it('identifica campos inválidos sem expor seus valores', () => {
    expect(() => parseEnv({ HOST: ' ', LOG_LEVEL: 'valor-invalido' })).toThrow(
      'Variáveis de ambiente inválidas: HOST, LOG_LEVEL.',
    );
  });
});
