# ShipNow API

API inicial de ShipNow desarrollada en Node.js para la pre-entrega del Módulo 1.

## Tecnologías

- Node.js 18+
- Express 4
- Mongoose 8 y MongoDB
- dotenv para variables de entorno
- Jest y Supertest para pruebas

## Inicio local

```bash
npm install
copy .env.example .env
npm start
```

Configure `MONGODB_URI` en `.env` con una instancia local o remota de MongoDB.
Para reinicio automático durante el desarrollo use `npm run dev`.

## Variables obligatorias

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto HTTP entre 1 y 65535. |
| `MONGODB_URI` | URI de conexión a MongoDB. |
| `NODE_ENV` | `development`, `test` o `production`. |

La configuración se carga y valida únicamente desde `src/config/env.config.js`.
Si falta una variable crítica o tiene un valor inválido, la aplicación finaliza antes de abrir el servidor.
El archivo `.env` está excluido y no debe subirse al repositorio.

## Arquitectura

- `routes/`: solo conecta métodos HTTP con métodos de los controladores.
- `controllers/`: única puerta HTTP; lee `req`, llama al servicio y construye `res`. No importa Mongoose.
- `services/`: contiene validaciones y decisiones de negocio.
- `repositories/`: único lugar que consulta MongoDB mediante Mongoose, incluidos filtros y proyecciones.
- `models/`: únicamente esquemas y restricciones del modelo.

La separación mantiene fuera de los repositorios las reglas de negocio y permite probar servicios sin acoplarlos a Express.

## Endpoints

### Productos

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/products` | Lista productos; acepta `status` e `inStock=true\|false`. |
| GET | `/api/products/:id` | Obtiene un producto. |
| POST | `/api/products` | Crea un producto. |
| PUT/PATCH | `/api/products/:id` | Actualiza un producto. |
| DELETE | `/api/products/:id` | Elimina un producto. |

### Usuarios

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/users` | Lista usuarios; acepta `role=ADMIN\|USER`. |
| GET | `/api/users/:id` | Obtiene un usuario. |
| POST | `/api/users` | Crea un usuario. |
| PUT/PATCH | `/api/users/:id` | Actualiza un usuario. |
| DELETE | `/api/users/:id` | Elimina un usuario. |

`GET /health` verifica que el proceso HTTP esté activo.

Ejemplo de creación de producto:

```json
{
  "name": "Mochila urbana",
  "description": "Mochila resistente",
  "price": 2500,
  "stock": 10
}
```

Ejemplo de creación de usuario:

```json
{
  "name": "Ana Pérez",
  "email": "ana@example.com",
  "password": "contraseña-segura",
  "role": "USER"
}
```

Las contraseñas se hashean con bcrypt antes de persistirlas y no se incluyen en las respuestas de usuarios.

## Pruebas

```bash
npm test
```
