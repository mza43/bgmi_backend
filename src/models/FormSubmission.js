const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      index: true,
    },
    gender: { type: String },
    fatScale: { type: Number },
    bmi: { type: Number },
    calorie: { type: Number },
    water: { type: Number },
    weightLoss: { type: Number },
    days: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FormSubmission", FormSchema);
