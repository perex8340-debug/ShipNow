const userRepository = require('../repositories/user.repository');
const { USER_ROLES } = require('../constants');
const bcrypt = require('bcryptjs');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

class UserService {
  constructor(repository = userRepository) {
    this.repository = repository;
  }

  async getAll(query = {}) {
    const role = query.role;
    if (role && !Object.values(USER_ROLES).includes(role)) {
      throw new HttpError(400, 'El rol de usuario no es válido.');
    }
    return this.repository.getAll({ role });
  }

  async getById(id) {
    this.assertValidId(id);
    const user = await this.repository.getById(id);
    if (!user) throw new HttpError(404, 'Usuario no encontrado.');
    return user;
  }

  async create(payload) {
    this.assertPayload(payload);
    const email = payload.email.toLowerCase().trim();
    if (await this.repository.getByEmail(email)) {
      throw new HttpError(409, 'Ya existe un usuario con ese email.');
    }
    const role = payload.role || USER_ROLES.USER;
    if (!Object.values(USER_ROLES).includes(role)) {
      throw new HttpError(400, 'El rol de usuario no es válido.');
    }
    const password = await bcrypt.hash(payload.password, 12);
    return this.repository.create({ ...payload, email, password, role });
  }

  async update(id, payload) {
    this.assertValidId(id);
    if (!payload || Object.keys(payload).length === 0) {
      throw new HttpError(400, 'Debe enviar al menos un campo para actualizar.');
    }
    const updates = { ...payload };
    if (updates.email) updates.email = updates.email.toLowerCase().trim();
    if (updates.role && !Object.values(USER_ROLES).includes(updates.role)) {
      throw new HttpError(400, 'El rol de usuario no es válido.');
    }
    if (updates.password !== undefined) {
      if (typeof updates.password !== 'string' || updates.password.length < 8) {
        throw new HttpError(400, 'La contraseña debe tener al menos 8 caracteres.');
      }
      updates.password = await bcrypt.hash(updates.password, 12);
    }
    const updated = await this.repository.updateById(id, updates);
    if (!updated) throw new HttpError(404, 'Usuario no encontrado.');
    return updated;
  }

  async delete(id) {
    this.assertValidId(id);
    const deleted = await this.repository.deleteById(id);
    if (!deleted) throw new HttpError(404, 'Usuario no encontrado.');
    return deleted;
  }

  assertPayload(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new HttpError(400, 'El cuerpo de la solicitud es inválido.');
    }
    if (typeof payload.name !== 'string' || payload.name.trim() === '') {
      throw new HttpError(400, 'El nombre del usuario es obligatorio.');
    }
    if (typeof payload.email !== 'string' || !payload.email.includes('@')) {
      throw new HttpError(400, 'El email del usuario no es válido.');
    }
    if (typeof payload.password !== 'string' || payload.password.length < 8) {
      throw new HttpError(400, 'La contraseña debe tener al menos 8 caracteres.');
    }
  }

  assertValidId(id) {
    if (typeof id !== 'string' || !/^[0-9a-fA-F]{24}$/.test(id)) {
      throw new HttpError(400, 'El identificador del usuario no es válido.');
    }
  }
}

module.exports = { UserService, HttpError };
