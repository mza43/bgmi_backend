const User = require("../models/User");

exports.getById = async (id) => {
  const user = await User.findById(id).select("-passwordHash").lean();
  if (!user) throw Object.assign(new Error("not found"), { status: 404 });
  return user;
};

exports.list = async () => {
  return User.find().select("-passwordHash").lean();
};

exports.update = async (id, patch) => {
  const allowed = ["name"];
  const data = {};
  for (const k of allowed) if (k in patch) data[k] = patch[k];
  const user = await User.findByIdAndUpdate(id, { $set: data }, { new: true })
    .select("-passwordHash")
    .lean();
  if (!user) throw Object.assign(new Error("not found"), { status: 404 });
  return user;
};

exports.remove = async (id) => {
  const res = await User.findByIdAndDelete(id);
  if (!res) throw Object.assign(new Error("not found"), { status: 404 });
  return { ok: true };
};
