import swaggerUi from "swagger-ui-express";
import { OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";
import { registry } from './registry.js';
import "./auth.openapi.js";
import "./admin.openapi.js";
import "./donor.openapi.js";
import "./hospital.openapi.js";
export function mountSwagger(app) {
    const generator = new OpenApiGeneratorV3(registry.definitions);
    const openapi = generator.generateDocument({
        openapi: "3.0.0",
        info: { title: "Blood Bank API", version: "1.0.0" },
    });
    app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapi));
}
//# sourceMappingURL=swagger.js.map