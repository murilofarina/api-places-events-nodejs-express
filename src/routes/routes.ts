import { Router } from "express";
import * as PlaceController from "../controllers/places-controller";

const router = Router();

router.get("/places", PlaceController.getPlace);
router.get("/places/:id", PlaceController.getPlaceById);

export default router;