const mongoose = require("mongoose");

const StepSchema = new mongoose.Schema(
  {
    title: String,
    subtitle: String,
    description: String,
    image: String,
    callouts: [String],
  },
  { _id: false }
);

const ResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      index: true,
    },
    formSubmissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FormSubmission",
      required: true,
      index: true,
    },
    steps: [StepSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Result", ResultSchema);
