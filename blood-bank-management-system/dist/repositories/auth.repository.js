import { prisma } from '../config/prisma.js';
export const authRepo = {
    findUserByEmail(email) {
        return prisma.user.findUnique({
            where: { email },
            include: { donorProfile: true, hospitalProfile: true },
        });
    },
    createDonorUser(data) {
        return prisma.user.create({
            data: {
                email: data.email,
                passwordHash: data.passwordHash,
                role: "DONOR",
                donorProfile: {
                    create: {
                        name: data.name,
                        phone: data.phone,
                        bloodGroup: data.bloodGroup,
                        dob: data.dob ? new Date(data.dob) : undefined,
                    },
                },
            },
            include: { donorProfile: true },
        });
    },
    createHospitalUser(data) {
        return prisma.user.create({
            data: {
                email: data.email,
                passwordHash: data.passwordHash,
                role: "HOSPITAL",
                hospitalProfile: {
                    create: {
                        hospitalName: data.hospitalName,
                        licenseId: data.licenseId,
                        addressLine1: data.addressLine1,
                        addressLine2: data.addressLine2,
                        city: data.city,
                        state: data.state,
                        postalCode: data.postalCode,
                        contactPhone: data.contactPhone,
                    },
                },
            },
            include: { hospitalProfile: true },
        });
    },
    createAdminUser(email, passwordHash) {
        return prisma.user.create({ data: { email, passwordHash, role: "ADMIN" } });
    },
    createRefreshToken(userId, tokenHash, expiresAt) {
        return prisma.refreshToken.create({
            data: { userId, tokenHash, expiresAt },
        });
    },
    findRefreshToken(userId, tokenHash) {
        return prisma.refreshToken.findFirst({
            where: { userId, tokenHash, revokedAt: null },
        });
    },
    revokeRefreshToken(id) {
        return prisma.refreshToken.update({
            where: { id },
            data: { revokedAt: new Date() },
        });
    },
    revokeAllRefreshTokensForUser(userId) {
        return prisma.refreshToken.updateMany({
            where: { userId, revokedAt: null },
            data: { revokedAt: new Date() },
        });
    },
};
//# sourceMappingURL=auth.repository.js.map