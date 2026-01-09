const productsService = require("../services/productsService");

exports.list = async (req, res, next) => {
  try {
    const products = await productsService.listActive();
    res.json({ products });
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
