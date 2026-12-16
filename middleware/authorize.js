import { RolePermissions } from "../permissions/rolePermission.js";
export const authorize = (requiredPermission) => {
  return (req, res, next) => {
    const permissions = RolePermissions[req.user.role] || [];

    console.log("ROLE:", req.user.role);
    console.log("REQUIRED:", requiredPermission);
    console.log("USER PERMISSIONS:", permissions);

    if (!permissions.includes(requiredPermission)) {
      return res.status(403).json({
        message: "You do not have permission to perform this action",
      });
    }

    next();
  };
};

export default authorize;
