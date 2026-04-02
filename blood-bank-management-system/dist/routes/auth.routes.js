import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { loginSchema, logoutSchema, refreshSchema, registerAdminSchema, registerDonorSchema, registerHospitalSchema } from "../validators/auth.validator.js";
import * as c from "../controllers/auth.controller.js";
const router = Router();
router.post("/register/donor", validate(registerDonorSchema), c.registerDonor);
router.post("/register/hospital", validate(registerHospitalSchema), c.registerHospital);
router.post("/register/admin", validate(registerAdminSchema), c.registerAdmin);
router.post("/login", validate(loginSchema), c.login);
router.post("/refresh", validate(refreshSchema), c.refresh);
router.post("/logout", validate(logoutSchema), c.logout);
export default router;
//# sourceMappingURL=auth.routes.js.map