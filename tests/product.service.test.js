const { ProductService } = require('../src/services/product.service');
const { PRODUCT_STATES } = require('../src/constants');

describe('ProductService', () => {
  test('rechaza estado inválido sin llamar al repository', async () => {
    const repository = { getAll: jest.fn() };
    const service = new ProductService(repository);

    await expect(service.getAll({ status: 'invalid' })).rejects.toMatchObject({
      status: 400
    });
    expect(repository.getAll).not.toHaveBeenCalled();
  });

  test('asigna OUT_OF_STOCK cuando se crea sin stock', async () => {
    const repository = { create: jest.fn(async (data) => data) };
    const service = new ProductService(repository);

    const result = await service.create({
      name: 'Mochila',
      price: 2500,
      stock: 0
    });

    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        stock: 0,
        status: PRODUCT_STATES.OUT_OF_STOCK
      })
    );
    expect(result.status).toBe(PRODUCT_STATES.OUT_OF_STOCK);
  });

  test('retorna 404 si el producto no existe', async () => {
    const id = '507f1f77bcf86cd799439011';
    const repository = { getById: jest.fn(async () => null) };
    const service = new ProductService(repository);

    await expect(service.getById(id)).rejects.toMatchObject({ status: 404 });
  });
});
