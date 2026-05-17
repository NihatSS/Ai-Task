import mongoose from "mongoose";

const analysisHistorySchema = new mongoose.Schema(
  {
    submittedText: {
      type: String,
      required: true,
      trim: true
    },
    aiProbability: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    humanProbability: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    verdict: {
      type: String,
      required: true,
      enum: ["Likely AI Generated", "Possibly Human Written", "Mixed Writing Style"]
    },
    explanation: {
      type: String,
      required: true
    },
    suspiciousSentences: {
      type: [String],
      default: []
    },
    writingSignals: {
      sentenceConsistency: { type: String, default: "Moderate" },
      repetitionPatterns: { type: String, default: "Moderate" },
      formalityLevel: { type: String, default: "Moderate" },
      grammarPatterns: { type: String, default: "Consistent" },
      sentenceComplexity: { type: String, default: "Moderate" }
    }
  },
  { timestamps: true }
);

export default mongoose.model("AnalysisHistory", analysisHistorySchema);
