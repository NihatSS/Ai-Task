import { getHistoryItemById, getHistoryItems } from "../services/historyService.js";

export const getHistory = async (_req, res, next) => {
  try {
    console.log("GET /api/history called");
    const items = await getHistoryItems();
    res.json(items);
  } catch (error) {
    console.error("Could not load history:", error.message);
    res.json([]);
  }
};

export const getHistoryById = async (req, res, next) => {
  try {
    const item = await getHistoryItemById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Analysis history item not found." });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
};
