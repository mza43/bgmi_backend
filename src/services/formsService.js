const Form = require("../models/FormSubmission");

exports.createForm = async (payload) => {
  // whitelist accepted fields to avoid storing unexpected properties
  const allowed = [
    "userId",
    "gender",
    "fatScale",
    "bmi",
    "calorie",
    "water",
    "weightLoss",
    "days",
  ];
  const data = {};
  for (const k of allowed) if (k in payload) data[k] = payload[k];
  return Form.create(data);
};

exports.getById = async (id) => {
  const form = await Form.findById(id).lean();
  if (!form) throw Object.assign(new Error("not found"), { status: 404 });
  return form;
};

exports.listByUser = async (userId) => {
  return Form.find({ userId }).lean();
};
