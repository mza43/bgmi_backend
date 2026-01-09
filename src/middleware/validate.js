const { ZodError } = require("zod");

module.exports = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse(req.body);
    req.body = parsed;
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res
        .status(400)
        .json({ error: "validation error", details: err.errors });
    }
    next(err);
  }
};
