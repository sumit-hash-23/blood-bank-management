import { z } from "zod";
import { BloodGroup } from "@prisma/client";
export const hospitalUpdateMeSchema = z.object({
    body: z.object({
        hospitalName: z.string().min(2).optional(),
        licenseId: z.string().min(2).optional(),
        addressLine1: z.string().min(2).optional(),
        addressLine2: z.string().optional(),
        city: z.string().min(2).optional(),
        state: z.string().min(2).optional(),
        postalCode: z.string().min(2).optional(),
        contactPhone: z.string().min(8).optional(),
    }),
});
export const hospitalCreateRequestSchema = z.object({
    body: z.object({
        bloodGroup: z.nativeEnum(BloodGroup),
        unitsRequested: z.number().int().positive(),
        notes: z.string().optional(),
        priority: z.enum(["NORMAL", "URGENT"]).optional(),
    }),
});
export const hospitalCancelRequestSchema = z.object({
    params: z.object({
        id: z.string().min(1),
    }),
});
//# sourceMappingURL=hospital.validator.js.map