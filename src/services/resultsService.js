const Result = require("../models/Result");
const Form = require("../models/FormSubmission");

exports.generateForForm = async (formId) => {
  const form = await Form.findById(formId).lean();
  if (!form) throw Object.assign(new Error("form not found"), { status: 404 });

  const steps = [
    {
      title: "Summary",
      subtitle: "Your overview",
      description: `BMI: ${form.bmi || "N/A"}`,
    },
  ];

  const result = await Result.create({
    userId: form.userId,
    formSubmissionId: form._id,
    steps,
  });
  return result;
};

exports.getById = async (id) => {
  const r = await Result.findById(id).lean();
  if (!r) throw Object.assign(new Error("not found"), { status: 404 });
  return r;
};

exports.listByForm = async (formId) => {
  return Result.find({ formSubmissionId: formId }).lean();
};
