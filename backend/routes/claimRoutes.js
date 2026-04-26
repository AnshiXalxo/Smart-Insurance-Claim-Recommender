import { Router } from "express";
import { predictClaim } from "../controllers/claimController.js";

const router = Router();

// POST /api/claim/predict
router.post("/predict", predictClaim);

export default router;