import express from "express";
const eventRoutes = express.Router();
import {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
} from "../controller/eventController.js";
import { Permissions } from "../permissions/permission.js";
import { authorize } from "../middleware/authorize.js";
import { authenticate } from "../middleware/authenticate.js";
import { upload } from "../config/multer.js";
eventRoutes.post(
  "organization/create-event",
  authenticate,
  authorize(Permissions.CREATE_EVENT),
  upload.single("image"),
  createEvent,
);
eventRoutes.get(
  "organization/all-events",
  authenticate,
  authorize(Permissions.VIEW_OWN_EVENTS),
  getAllEvents,
);

eventRoutes.get(
  "Organization/single-event",
  authenticate,
  authorize(Permissions.VIEW_OWN_EVENT),
  getSingleEvent,
);
eventRoutes.patch(
  "organization/update-event/:eventId",
  authenticate,
  authorize(Permissions.UPDATE_OWN_EVENT),
  updateEvent,
);
eventRoutes.delete(
  "organization/delete-event/:eventId",
  authenticate,
  authorize(Permissions.DELETE_OWN_EVENT),
  deleteEvent,
);
// users event routes
eventRoutes.get(
  "/users/browse-events",
  authenticate,
  authorize(VIEW_EVENTS),
  getAllEvents,
);
eventRoutes.get(
  "/users/browse-event",
  authenticate,
  authorize(VIEW_EVENT),
  getSingleEvent,
);

export default eventRoute;
