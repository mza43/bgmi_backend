const formsService = require("../services/formsService");

exports.create = async (req, res, next) => {
  try {
    const form = await formsService.createForm(req.body);
    res.status(201).json({ form });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const form = await formsService.getById(req.params.id);
    res.json({ form });
  } catch (err) {
    next(err);
  }
};

exports.listByUser = async (req, res, next) => {
  try {
    const forms = await formsService.listByUser(req.params.userId);
    res.json({ forms });
  } catch (err) {
    next(err);
  }
};
