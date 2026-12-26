import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter a title"],
      trim: true,
      maxlength: [80, "Title cannot exceed 80 characters"]
    },
    amount: {
      type: Number,
      required: [true, "Please enter an amount"],
      min: [0.01, "Amount must be greater than zero"]
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true
    },
    category: {
      type: String,
      required: [true, "Please choose a category"],
      trim: true
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    note: {
      type: String,
      trim: true,
      maxlength: [240, "Note cannot exceed 240 characters"],
      default: ""
    }
  },
  { timestamps: true }
);

transactionSchema.index({ date: -1, type: 1 });

export default mongoose.model("Transaction", transactionSchema);
