describe('env.config', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    jest.resetModules();
  });

  test('rechaza cuando falta una variable crítica', () => {
    delete process.env.MONGODB_URI;
    process.env.PORT = '3000';
    process.env.NODE_ENV = 'test';
    jest.resetModules();

    expect(() => require('../src/config/env.config')).toThrow(
      'Faltan variables de entorno críticas: MONGODB_URI'
    );
  });

  test('valida y congela la configuración', () => {
    process.env.PORT = '4000';
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/shipnow-test';
    process.env.NODE_ENV = 'test';
    jest.resetModules();

    const env = require('../src/config/env.config');
    expect(env).toMatchObject({
      port: 4000,
      mongodbUri: 'mongodb://127.0.0.1:27017/shipnow-test',
      nodeEnv: 'test'
    });
    expect(Object.isFrozen(env)).toBe(true);
  });

  test('rechaza PORT fuera de rango', () => {
    process.env.PORT = '70000';
    process.env.MONGODB_URI = 'mongodb://localhost/shipnow';
    process.env.NODE_ENV = 'test';
    jest.resetModules();

    expect(() => require('../src/config/env.config')).toThrow(
      'PORT debe ser un número entero entre 1 y 65535'
    );
  });
});
