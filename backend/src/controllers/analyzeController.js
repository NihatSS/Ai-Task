import { analyzeTextWithAi } from "../services/aiDetectionService.js";
import { createHistoryItem } from "../services/historyService.js";

export const analyzeText = async (req, res, next) => {
  try {
    const { text } = req.body;
    console.log(`POST /api/analyze called with ${text.length} characters`);

    const analysis = await analyzeTextWithAi(text);
    let saved = null;

    try {
      saved = await createHistoryItem({ text, analysis });
      console.log(`Analysis saved to MongoDB with id ${saved._id}`);
    } catch (databaseError) {
      // This keeps the first end-to-end test working even when MongoDB is not running yet.
      console.error("Could not save analysis history:", databaseError.message);
    }

    res.status(201).json({
      id: saved?._id || null,
      ...analysis,
      createdAt: saved?.createdAt || new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
