import Item from "../models/Item.js";

export async function getDashboard(req, res) {
  const [totalReports, totalLost, totalFound, totalOpen, totalReturned] =
    await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Returned" })
    ]);

  res.json({ totalReports, totalLost, totalFound, totalOpen, totalReturned });
}
