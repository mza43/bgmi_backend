const resultsService = require("../services/resultsService");

exports.generate = async (req, res, next) => {
  try {
    const result = await resultsService.generateForForm(req.params.formId);
    res.status(201).json({ result });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const result = await resultsService.getById(req.params.id);
    res.json({ result });
  } catch (err) {
    next(err);
  }
};

exports.listByForm = async (req, res, next) => {
  try {
    const results = await resultsService.listByForm(req.params.formId);
    res.json({ results });
  } catch (err) {
    next(err);
  }
};
