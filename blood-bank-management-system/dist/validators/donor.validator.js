import { z } from "zod";
import { BloodGroup } from "@prisma/client";
export const donorUpdateMeSchema = z.object({
    body: z.object({
        name: z.string().min(2).optional(),
        phone: z.string().min(8).optional(),
        bloodGroup: z.nativeEnum(BloodGroup).optional(),
        dob: z.string().datetime().optional(),
    }),
});
export const donorCreateAppointmentSchema = z.object({
    body: z.object({
        appointmentDateTime: z.string().datetime(),
    }),
});
//# sourceMappingURL=donor.validator.js.map