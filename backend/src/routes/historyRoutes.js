import { Router } from "express";
import { getHistory, getHistoryById } from "../controllers/historyController.js";

const router = Router();

router.get("/", getHistory);
router.get("/:id", getHistoryById);

export default router;
