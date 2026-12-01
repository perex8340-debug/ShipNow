const Product = require('../models/product.model');

const PUBLIC_PROJECTION = 'name description price stock status createdAt updatedAt';

class ProductRepository {
  async getAll({ status, inStock } = {}) {
    const filter = {};
    if (status) filter.status = status;
    if (inStock) filter.stock = { $gt: 0 };
    return Product.find(filter).select(PUBLIC_PROJECTION).sort({ createdAt: -1 }).lean();
  }

  async getById(id) {
    return Product.findById(id).select(PUBLIC_PROJECTION).lean();
  }

  async create(data) {
    return Product.create(data);
  }

  async updateById(id, data) {
    return Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
      projection: PUBLIC_PROJECTION
    }).lean();
  }

  async deleteById(id) {
    return Product.findByIdAndDelete(id).select(PUBLIC_PROJECTION).lean();
  }
}

module.exports = new ProductRepository();
