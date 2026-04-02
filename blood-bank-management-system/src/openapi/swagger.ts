import swaggerUi from "swagger-ui-express";
import { OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";
import type { Express } from "express";
import { registry } from './registry.js';
import "./auth.openapi.js";
import "./admin.openapi.js";
import "./donor.openapi.js";
import "./hospital.openapi.js";

export function mountSwagger(app: Express) {
    const generator = new OpenApiGeneratorV3(registry.definitions);
    const openapi = generator.generateDocument({
        openapi: "3.0.0",
        info: { title: "Blood Bank API", version: "1.0.0" },
    });

    openapi.components ??= {};
    (openapi.components as any).securitySchemes ??= {};
    (openapi.components as any).securitySchemes.bearerAuth = {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
    };

    (openapi as any).security = [{ bearerAuth: [] }];

    app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapi));
}
