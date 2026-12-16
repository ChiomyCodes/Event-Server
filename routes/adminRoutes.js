import express from "express";
const adminRoutes = express.Router();
import {
  deleteUser,
  getAllUsers,
  loginAdmin,
  promoteToOrganizer,
  getAllRequests,
} from "../controller/adminController.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { RolePermissions } from "../permissions/rolePermission.js";
import { Permissions } from "../permissions/permission.js";

adminRoutes.post(
  "/login-admin",

  loginAdmin,
);
adminRoutes.get(
  "/all-users",
  authenticate,
  authorize(Permissions.VIEW_USERS),
  getAllUsers,
);
adminRoutes.delete(
  "/delete-user/:userId",

  authenticate,
  authorize(Permissions.DELETE_USER),
  deleteUser,
);
adminRoutes.get("/all-requests", getAllRequests);

adminRoutes.patch(
  "/:requestId/approve",
  authenticate,
  authorize(Permissions.APPROVE_REQUEST),
  promoteToOrganizer,
);

export default adminRoutes;
