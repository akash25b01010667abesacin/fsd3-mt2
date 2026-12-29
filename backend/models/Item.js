import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      maxlength: [120, "Item name cannot exceed 120 characters"]
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"]
    },
    reportType: {
      type: String,
      required: [true, "Report type is required"],
      enum: ["Lost", "Found"]
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"]
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [160, "Location cannot exceed 160 characters"]
    },
    reportDate: {
      type: Date,
      required: [true, "Report date is required"]
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      maxlength: [120, "Student name cannot exceed 120 characters"]
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      maxlength: [40, "Roll number cannot exceed 40 characters"]
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid contact email"]
    },
    status: {
      type: String,
      enum: ["Open", "Claimed", "Returned"],
      default: "Open"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
