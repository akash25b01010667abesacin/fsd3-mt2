import mongoose from "mongoose";
import Item from "../models/Item.js";

const allowedFields = [
  "itemName",
  "description",
  "reportType",
  "category",
  "location",
  "reportDate",
  "studentName",
  "rollNumber",
  "contactEmail",
  "status"
];

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

export async function createItem(req, res) {
  const fields = Object.fromEntries(
    allowedFields
      .filter((field) => field !== "status" && req.body[field] !== undefined)
      .map((field) => [field, req.body[field]])
  );
  const item = await Item.create(fields);
  res.status(201).json(item);
}

export async function getItems(req, res) {
  const filter = {};
  const { reportType, category, search } = req.query;

  if (reportType) {
    if (!["Lost", "Found"].includes(reportType)) {
      return res.status(400).json({ message: "reportType must be Lost or Found" });
    }
    filter.reportType = reportType;
  }
  if (category) {
    const categories = ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"];
    if (!categories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }
    filter.category = category;
  }
  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.itemName = { $regex: escapedSearch, $options: "i" };
  }

  const items = await Item.find(filter).sort({ createdAt: -1 });
  res.json(items);
}

export async function getItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  const item = await Item.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Item report not found" });
  }
  res.json(item);
}

export async function updateItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  const updates = Object.fromEntries(
    allowedFields
      .filter((field) => req.body[field] !== undefined)
      .map((field) => [field, req.body[field]])
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one valid field to update" });
  }

  const item = await Item.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });
  if (!item) {
    return res.status(404).json({ message: "Item report not found" });
  }
  res.json(item);
}

export async function deleteItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Item report not found" });
  }
  res.json({ message: "Item report deleted" });
}
