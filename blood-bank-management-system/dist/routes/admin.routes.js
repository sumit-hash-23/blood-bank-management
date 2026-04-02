import { Router } from "express";
import { adminController } from "../controllers/admin.controller.js";
import { validate } from "../middlewares/validate.js";
import { adminListRequestsSchema, adminDecideRequestSchema, adminListAppointmentsSchema, adminCompleteAppointmentSchema } from "../validators/admin.validator.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { Role } from "../constants/Role.js";
export const adminRouter = Router();
adminRouter.use(authenticate, authorize(Role.ADMIN));
adminRouter.get("/stock", adminController.getStock);
adminRouter.get("/stock/movements", adminController.listMovements);
adminRouter.get("/requests", validate(adminListRequestsSchema), adminController.listRequests);
adminRouter.post("/requests/:id/approve", validate(adminDecideRequestSchema), adminController.approveRequest);
adminRouter.post("/requests/:id/reject", validate(adminDecideRequestSchema), adminController.rejectRequest);
adminRouter.get("/appointments", validate(adminListAppointmentsSchema), adminController.listAppointments);
adminRouter.post("/appointments/:id/complete", validate(adminCompleteAppointmentSchema), adminController.completeAppointment);
export default adminRouter;
//# sourceMappingURL=admin.routes.js.map