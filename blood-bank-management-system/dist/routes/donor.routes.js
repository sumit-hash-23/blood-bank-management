import { Router } from "express";
import { donorController } from "../controllers/donor.controller.js";
import { donorCreateAppointmentSchema, donorUpdateMeSchema } from "../validators/donor.validator.js";
import { validate } from "../middlewares/validate.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { Role } from "../constants/Role.js";
export const donorRouter = Router();
donorRouter.use(authenticate, authorize(Role.DONOR));
donorRouter.get("/me", donorController.getMe);
donorRouter.put("/me", validate(donorUpdateMeSchema), donorController.updateMe);
donorRouter.post("/appointments", validate(donorCreateAppointmentSchema), donorController.createAppointment);
donorRouter.get("/appointments", donorController.listAppointments);
donorRouter.get("/donations", donorController.listDonations);
export default donorRouter;
//# sourceMappingURL=donor.routes.js.map