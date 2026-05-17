import { Router } from "express";
import { analyzeText } from "../controllers/analyzeController.js";
import { validateAnalyzeRequest } from "../middleware/validateAnalyze.js";

const router = Router();

router.post("/", validateAnalyzeRequest, analyzeText);

export default router;
