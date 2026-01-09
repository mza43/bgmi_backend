const checkoutService = require("../services/checkoutService");

exports.createOrder = async (req, res, next) => {
  try {
    const order = await checkoutService.createOrder(req.body);
    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
};

exports.mockPay = async (req, res, next) => {
  try {
    const order = await checkoutService.mockPay(req.params.orderId);
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const order = await checkoutService.getOrder(req.params.id);
    res.json({ order });
  } catch (err) {
    next(err);
  }
};
