import { Router } from "express";
import { hospitalController } from "../controllers/hospital.controller.js";
import { validate } from "../middlewares/validate.js";
import { hospitalCancelRequestSchema, hospitalCreateRequestSchema, hospitalUpdateMeSchema } from "../validators/hospital.validator.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { Role } from "../constants/Role.js";
export const hospitalRouter = Router();
hospitalRouter.use(authenticate, authorize(Role.HOSPITAL));
hospitalRouter.get("/me", hospitalController.getMe);
hospitalRouter.put("/me", validate(hospitalUpdateMeSchema), hospitalController.updateMe);
hospitalRouter.post("/requests", validate(hospitalCreateRequestSchema), hospitalController.createRequest);
hospitalRouter.get("/requests", hospitalController.listRequests);
hospitalRouter.post("/requests/:id/cancel", validate(hospitalCancelRequestSchema), hospitalController.cancelRequest);
export default hospitalRouter;
//# sourceMappingURL=hospital.routes.js.map