const productsService = require("../services/productsService");

exports.create = async (req, res, next) => {
  try {
    const product = await productsService.create(req.body);
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const product = await productsService.getById(req.params.id);
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const product = await productsService.update(req.params.id, req.body);
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const out = await productsService.remove(req.params.id);
    res.json(out);
  } catch (err) {
    next(err);
  }
};
