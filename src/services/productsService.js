const Product = require("../models/Product");

exports.listActive = async () => {
  return Product.find({ active: true }).lean();
};

exports.create = async (data) => {
  const p = new Product(data);
  return p.save();
};

exports.getById = async (id) => {
  const p = await Product.findById(id).lean();
  if (!p) throw Object.assign(new Error("not found"), { status: 404 });
  return p;
};

exports.update = async (id, patch) => {
  const allowed = ["name", "price", "currency", "active", "sku"];
  const data = {};
  for (const k of allowed) if (k in patch) data[k] = patch[k];
  const p = await Product.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true }
  ).lean();
  if (!p) throw Object.assign(new Error("not found"), { status: 404 });
  return p;
};

exports.remove = async (id) => {
  const res = await Product.findByIdAndDelete(id);
  if (!res) throw Object.assign(new Error("not found"), { status: 404 });
  return { ok: true };
};
