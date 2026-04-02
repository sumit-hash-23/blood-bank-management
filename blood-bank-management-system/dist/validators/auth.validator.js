import { z } from "../config/zod.js";
export const registerDonorSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
        name: z.string().min(2),
        phone: z.string().min(8),
        bloodGroup: z.enum(["A_POS", "A_NEG", "B_POS", "B_NEG", "AB_POS", "AB_NEG", "O_POS", "O_NEG"]),
        dob: z.string().datetime().optional(),
    }),
});
export const registerHospitalSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
        hospitalName: z.string().min(2),
        licenseId: z.string().min(2),
        addressLine1: z.string().min(2),
        addressLine2: z.string().optional(),
        city: z.string().min(2),
        state: z.string().min(2),
        postalCode: z.string().min(2),
        contactPhone: z.string().min(8),
    }),
});
export const registerAdminSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
    }),
});
export const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
    }),
});
export const refreshSchema = z.object({
    body: z.object({
        refreshToken: z.string().min(10),
    }),
});
export const logoutSchema = z.object({
    body: z.object({
        refreshToken: z.string().min(10),
    }),
});
//# sourceMappingURL=auth.validator.js.map