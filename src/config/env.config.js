const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function validateEnvironment(environment = process.env) {
  const required = ['PORT', 'MONGODB_URI', 'NODE_ENV'];
  const missing = required.filter((name) => {
    const value = environment[name];
    return typeof value !== 'string' || value.trim() === '';
  });

  if (missing.length > 0) {
    throw new Error(
      `Faltan variables de entorno críticas: ${missing.join(', ')}. ` +
      'Configurelas en .env o revise .env.example.'
    );
  }

  const port = Number(environment.PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT debe ser un número entero entre 1 y 65535.');
  }

  const allowedEnvironments = ['development', 'test', 'production'];
  if (!allowedEnvironments.includes(environment.NODE_ENV)) {
    throw new Error(
      `NODE_ENV inválido: "${environment.NODE_ENV}". ` +
      `Valores permitidos: ${allowedEnvironments.join(', ')}.`
    );
  }

  return Object.freeze({
    port,
    mongodbUri: environment.MONGODB_URI.trim(),
    nodeEnv: environment.NODE_ENV
  });
}

module.exports = validateEnvironment();
module.exports.validateEnvironment = validateEnvironment;
