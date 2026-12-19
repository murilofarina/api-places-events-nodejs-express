import { Router } from "express";
import * as PlaceController from "../controllers/places-controller";
import * as EventController from "../controllers/events-controller";

const router = Router();

router.get("/places", PlaceController.getPlace);
router.post("/places", PlaceController.postPlace);
router.delete("/places/:id", PlaceController.deletePlace);
router.patch("/places/:id", PlaceController.updatePlace);
router.get("/places/:id", PlaceController.getPlaceById);

router.get("/events", EventController.getEvent);
router.post("/events", EventController.postEvent);


export default router;