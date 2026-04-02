import { z } from "zod";
import { AppointmentStatus, RequestStatus } from "@prisma/client";
export const adminListRequestsSchema = z.object({
    query: z.object({
        status: z.nativeEnum(RequestStatus).optional(),
    }),
});
export const adminDecideRequestSchema = z.object({
    params: z.object({
        id: z.string().min(1),
    }),
});
export const adminListAppointmentsSchema = z.object({
    query: z.object({
        status: z.nativeEnum(AppointmentStatus).optional(),
    }),
});
export const adminCompleteAppointmentSchema = z.object({
    params: z.object({
        id: z.string().min(1),
    }),
    body: z.object({
        units: z.number().int().positive().default(1),
    }),
});
//# sourceMappingURL=admin.validator.js.map