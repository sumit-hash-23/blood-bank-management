import { prisma } from "../config/prisma.js";
export const adminRepository = {
    getStock(db = prisma) {
        return db.bloodStock.findMany({ orderBy: { bloodGroup: "asc" } });
    },
    listStockMovements(db = prisma) {
        return db.stockMovement.findMany({ orderBy: { performedAt: "desc" }, take: 500 });
    },
    listRequests(status, db = prisma) {
        return db.bloodRequest.findMany({
            where: status ? { status } : {},
            orderBy: { createdAt: "desc" },
        });
    },
    getRequestById(requestId, db = prisma) {
        return db.bloodRequest.findUnique({ where: { id: requestId } });
    },
    updateRequestDecision(requestId, data, db = prisma) {
        return db.bloodRequest.update({
            where: { id: requestId },
            data,
        });
    },
    getBloodStock(bloodGroup, db = prisma) {
        return db.bloodStock.findUnique({ where: { bloodGroup } });
    },
    upsertBloodStock(bloodGroup, createUnits, updateUnits, db = prisma) {
        return db.bloodStock.upsert({
            where: { bloodGroup },
            create: { bloodGroup, availableUnits: createUnits },
            update: { availableUnits: updateUnits },
        });
    },
    createStockMovement(data, db = prisma) {
        return db.stockMovement.create({ data });
    },
    listAppointments(status, db = prisma) {
        return db.appointment.findMany({
            where: status ? { status } : {},
            orderBy: { appointmentDateTime: "asc" },
        });
    },
    getAppointmentWithDonation(appointmentId, db = prisma) {
        return db.appointment.findUnique({
            where: { id: appointmentId },
            include: { donation: { select: { id: true } } },
        });
    },
    updateAppointmentStatus(appointmentId, status, updatedById, db = prisma) {
        return db.appointment.update({
            where: { id: appointmentId },
            data: { status, updatedById },
        });
    },
    getDonorProfileByUserId(userId, db = prisma) {
        return db.donorProfile.findUnique({ where: { userId } });
    },
    createDonation(data, db = prisma) {
        return db.donation.create({ data });
    },
};
//# sourceMappingURL=admin.repository.js.map