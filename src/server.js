const env = require('./config/env.config');
const app = require('./app');
const database = require('./repositories/database.repository');

async function start() {
  await database.connect(env.mongodbUri);
  const server = app.listen(env.port, () => {
    console.log(`ShipNow API escuchando en puerto ${env.port} (${env.nodeEnv})`);
  });

  const shutdown = async (signal) => {
    console.log(`${signal} recibido; cerrando servidor...`);
    server.close(async () => {
      await database.disconnect();
      process.exit(0);
    });
  };
  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

start().catch((error) => {
  console.error(`No se pudo iniciar ShipNow API: ${error.message}`);
  process.exitCode = 1;
});
