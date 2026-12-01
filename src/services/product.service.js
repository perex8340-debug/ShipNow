const productRepository = require('../repositories/product.repository');
const { PRODUCT_STATES } = require('../constants');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

class ProductService {
  constructor(repository = productRepository) {
    this.repository = repository;
  }

  async getAll(query = {}) {
    const status = query.status;
    if (status && !Object.values(PRODUCT_STATES).includes(status)) {
      throw new HttpError(400, 'El estado del producto no es válido.');
    }
    let inStock = undefined;
    if (query.inStock !== undefined) {
      if (!['true', 'false'].includes(query.inStock)) {
        throw new HttpError(400, 'inStock debe ser true o false.');
      }
      inStock = query.inStock === 'true';
    }
    return this.repository.getAll({ status, inStock });
  }

  async getById(id) {
    this.assertValidId(id);
    const product = await this.repository.getById(id);
    if (!product) throw new HttpError(404, 'Producto no encontrado.');
    return product;
  }

  async create(payload) {
    this.assertPayload(payload);
    const stock = payload.stock ?? 0;
    const status = payload.status || (
      stock > 0 ? PRODUCT_STATES.AVAILABLE : PRODUCT_STATES.OUT_OF_STOCK
    );
    if (!Object.values(PRODUCT_STATES).includes(status)) {
      throw new HttpError(400, 'El estado del producto no es válido.');
    }
    return this.repository.create({ ...payload, stock, status });
  }

  async update(id, payload) {
    this.assertValidId(id);
    if (!payload || Object.keys(payload).length === 0) {
      throw new HttpError(400, 'Debe enviar al menos un campo para actualizar.');
    }
    if (payload.status && !Object.values(PRODUCT_STATES).includes(payload.status)) {
      throw new HttpError(400, 'El estado del producto no es válido.');
    }
    const updated = await this.repository.updateById(id, payload);
    if (!updated) throw new HttpError(404, 'Producto no encontrado.');
    return updated;
  }

  async delete(id) {
    this.assertValidId(id);
    const deleted = await this.repository.deleteById(id);
    if (!deleted) throw new HttpError(404, 'Producto no encontrado.');
    return deleted;
  }

  assertPayload(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new HttpError(400, 'El cuerpo de la solicitud es inválido.');
    }
    if (typeof payload.name !== 'string' || payload.name.trim() === '') {
      throw new HttpError(400, 'El nombre del producto es obligatorio.');
    }
    if (typeof payload.price !== 'number' || payload.price < 0) {
      throw new HttpError(400, 'El precio debe ser un número mayor o igual a 0.');
    }
  }

  assertValidId(id) {
    if (typeof id !== 'string' || !/^[0-9a-fA-F]{24}$/.test(id)) {
      throw new HttpError(400, 'El identificador del producto no es válido.');
    }
  }
}

module.exports = { ProductService, HttpError };
