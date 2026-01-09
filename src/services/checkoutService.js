const Product = require("../models/Product");
const Order = require("../models/Order");

exports.createOrder = async ({ items = [], currency = "USD" }) => {
  if (!items.length)
    throw Object.assign(new Error("no items"), { status: 400 });
  let total = 0;
  const enriched = [];
  for (const it of items) {
    const p = await Product.findOne({ sku: it.sku });
    if (!p)
      throw Object.assign(new Error(`product not found: ${it.sku}`), {
        status: 400,
      });
    const qty = it.qty || 1;
    total += p.price * qty;
    enriched.push({
      productId: p._id,
      sku: p.sku,
      name: p.name,
      qty,
      price: p.price,
    });
  }
  const order = await Order.create({ items: enriched, total, currency });
  return order;
};

exports.mockPay = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order)
    throw Object.assign(new Error("order not found"), { status: 404 });
  order.status = "paid";
  order.paymentRef = `MOCKPAY-${Date.now()}`;
  await order.save();
  return order;
};

exports.getOrder = async (id) => {
  const order = await Order.findById(id).lean();
  if (!order) throw Object.assign(new Error("not found"), { status: 404 });
  return order;
};
