const { ProductService } = require('../services/product.service');

const service = new ProductService();

module.exports = {
  getAll: async (req, res, next) => {
    try {
      res.status(200).json(await service.getAll(req.query));
    } catch (error) {
      next(error);
    }
  },
  getById: async (req, res, next) => {
    try {
      res.status(200).json(await service.getById(req.params.id));
    } catch (error) {
      next(error);
    }
  },
  create: async (req, res, next) => {
    try {
      res.status(201).json(await service.create(req.body));
    } catch (error) {
      next(error);
    }
  },
  update: async (req, res, next) => {
    try {
      res.status(200).json(await service.update(req.params.id, req.body));
    } catch (error) {
      next(error);
    }
  },
  remove: async (req, res, next) => {
    try {
      await service.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
};
