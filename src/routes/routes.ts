import { Router } from "express";
import { getPlace } from "../controllers/places-controller";

const router = Router();

router.get("/places", getPlace);

export default router;