import { Router } from "express";
import authRoutes from "./auth.routes.js";
import donorRoutes from "./donor.routes.js";
import hospitalRoutes from "./hospital.routes.js";
import adminRoutes from "./admin.routes.js";
const router = Router();
router.use("/api/v1/auth", authRoutes);
router.use("/api/v1/donor", donorRoutes);
router.use("/api/v1/hospital", hospitalRoutes);
router.use("/api/v1/admin", adminRoutes);
export default router;
//# sourceMappingURL=index.js.map