import { hospitalCancelRequestSchema, hospitalCreateRequestSchema, hospitalUpdateMeSchema } from "../validators/hospital.validator.js";
import { registry } from "./registry.js";
export const HOSPITAL_BASE = "/api/v1/hospital";
const HospitalUpdateMeBody = hospitalUpdateMeSchema.shape.body;
const HospitalCreateRequestBody = hospitalCreateRequestSchema.shape.body;
const HospitalCancelRequestParams = hospitalCancelRequestSchema.shape.params;
registry.register("HospitalUpdateMeBody", HospitalUpdateMeBody);
registry.register("HospitalCreateRequestBody", HospitalCreateRequestBody);
registry.register("HospitalCancelRequestParams", HospitalCancelRequestParams);
registry.registerPath({
    method: "get",
    path: `${HOSPITAL_BASE}/me`,
    tags: ["Hospital"],
    summary: "Get my hospital profile",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "put",
    path: `${HOSPITAL_BASE}/me`,
    tags: ["Hospital"],
    summary: "Update my hospital profile",
    security: [{ bearerAuth: [] }],
    request: {
        body: {
            content: {
                "application/json": { schema: HospitalUpdateMeBody },
            },
        },
    },
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${HOSPITAL_BASE}/requests`,
    tags: ["Hospital"],
    summary: "Create a blood request",
    security: [{ bearerAuth: [] }],
    request: {
        body: {
            content: {
                "application/json": { schema: HospitalCreateRequestBody },
            },
        },
    },
    responses: { 201: { description: "Created" } },
});
registry.registerPath({
    method: "get",
    path: `${HOSPITAL_BASE}/requests`,
    tags: ["Hospital"],
    summary: "List my blood requests",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${HOSPITAL_BASE}/requests/{id}/cancel`,
    tags: ["Hospital"],
    summary: "Cancel a pending blood request",
    security: [{ bearerAuth: [] }],
    request: {
        params: HospitalCancelRequestParams,
    },
    responses: { 200: { description: "OK" } },
});
//# sourceMappingURL=hospital.openapi.js.map