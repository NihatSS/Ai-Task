import AnalysisHistory from "../models/AnalysisHistory.js";
import mongoose from "mongoose";

export const createHistoryItem = async ({ text, analysis }) => {
  if (mongoose.connection.readyState !== 1) {
    throw new Error("MongoDB is not connected.");
  }

  return AnalysisHistory.create({
    submittedText: text,
    aiProbability: analysis.aiProbability,
    humanProbability: analysis.humanProbability,
    verdict: analysis.verdict,
    explanation: analysis.explanation,
    suspiciousSentences: analysis.suspiciousSentences,
    writingSignals: analysis.writingSignals
  });
};

export const getHistoryItems = async () => {
  if (mongoose.connection.readyState !== 1) {
    return [];
  }

  return AnalysisHistory.find().sort({ createdAt: -1 }).limit(100);
};

export const getHistoryItemById = async (id) => {
  if (mongoose.connection.readyState !== 1) {
    throw new Error("MongoDB is not connected.");
  }

  return AnalysisHistory.findById(id);
};
