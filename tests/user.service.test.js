const { UserService } = require('../src/services/user.service');
const { USER_ROLES } = require('../src/constants');
const bcrypt = require('bcryptjs');

describe('UserService', () => {
  test('usa USER por defecto, normaliza el email y nunca devuelve la contraseña', async () => {
    const repository = {
      getByEmail: jest.fn(async () => null),
      create: jest.fn(async ({ password, ...user }) => user)
    };
    const service = new UserService(repository);

    const rawPassword = 'secreto123';
    const result = await service.create({
      name: 'Ana',
      email: ' ANA@Ejemplo.COM ',
      password: rawPassword
    });

    expect(result.email).toBe('ana@ejemplo.com');
    expect(result.role).toBe(USER_ROLES.USER);
    expect(result).not.toHaveProperty('password');
    const storedPassword = repository.create.mock.calls[0][0].password;
    expect(storedPassword).not.toBe(rawPassword);
    await expect(bcrypt.compare(rawPassword, storedPassword)).resolves.toBe(true);
  });

  test('hashea una contraseña actualizada antes de persistirla', async () => {
    const repository = {
      updateById: jest.fn(async (id, updates) => updates)
    };
    const service = new UserService(repository);
    const rawPassword = 'nuevaClave123';

    await service.update('507f1f77bcf86cd799439011', { password: rawPassword });

    const storedPassword = repository.updateById.mock.calls[0][1].password;
    expect(storedPassword).not.toBe(rawPassword);
    await expect(bcrypt.compare(rawPassword, storedPassword)).resolves.toBe(true);
  });

  test('rechaza email duplicado', async () => {
    const repository = {
      getByEmail: jest.fn(async () => ({ _id: 'existing' }))
    };
    const service = new UserService(repository);

    await expect(service.create({
      name: 'Ana',
      email: 'ana@ejemplo.com',
      password: 'secreto123'
    })).rejects.toMatchObject({ status: 409 });
  });
});
