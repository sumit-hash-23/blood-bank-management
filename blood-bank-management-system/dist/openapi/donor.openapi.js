import { donorCreateAppointmentSchema, donorUpdateMeSchema } from "../validators/donor.validator.js";
import { registry } from "./registry.js";
export const DONOR_BASE = "/api/v1/donor";
const DonorUpdateMeBody = donorUpdateMeSchema.shape.body;
const DonorCreateAppointmentBody = donorCreateAppointmentSchema.shape.body;
registry.register("DonorUpdateMeBody", DonorUpdateMeBody);
registry.register("DonorCreateAppointmentBody", DonorCreateAppointmentBody);
registry.registerPath({
    method: "get",
    path: `${DONOR_BASE}/me`,
    tags: ["Donor"],
    summary: "Get my donor profile",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "put",
    path: `${DONOR_BASE}/me`,
    tags: ["Donor"],
    summary: "Update my donor profile",
    security: [{ bearerAuth: [] }],
    request: {
        body: {
            content: {
                "application/json": { schema: DonorUpdateMeBody },
            },
        },
    },
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${DONOR_BASE}/appointments`,
    tags: ["Donor"],
    summary: "Create an appointment",
    security: [{ bearerAuth: [] }],
    request: {
        body: {
            content: {
                "application/json": { schema: DonorCreateAppointmentBody },
            },
        },
    },
    responses: { 201: { description: "Created" } },
});
registry.registerPath({
    method: "get",
    path: `${DONOR_BASE}/appointments`,
    tags: ["Donor"],
    summary: "List my appointments",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "get",
    path: `${DONOR_BASE}/donations`,
    tags: ["Donor"],
    summary: "List my donations",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
//# sourceMappingURL=donor.openapi.js.map