import { prisma } from "../config/prisma.js";
import { AppointmentStatus, DonationStatus } from "@prisma/client";
export const donorRepository = {
    getProfileByUserId(userId, db = prisma) {
        return db.donorProfile.findUnique({ where: { userId } });
    },
    updateProfileByUserId(userId, data, db = prisma) {
        return db.donorProfile.update({ where: { userId }, data });
    },
    findOverlappingScheduledAppointment(userId, windowStart, windowEnd, db = prisma) {
        return db.appointment.findFirst({
            where: {
                donorUserId: userId,
                status: AppointmentStatus.SCHEDULED,
                appointmentDateTime: { gte: windowStart, lte: windowEnd },
            },
        });
    },
    createAppointment(data, db = prisma) {
        return db.appointment.create({ data });
    },
    listAppointmentsByUserId(userId, db = prisma) {
        return db.appointment.findMany({
            where: { donorUserId: userId },
            orderBy: { appointmentDateTime: "desc" },
        });
    },
    findLastSuccessfulDonationDate(userId, db = prisma) {
        return db.donation.findFirst({
            where: { donorUserId: userId, status: DonationStatus.SUCCESS },
            orderBy: { donatedAt: "desc" },
            select: { donatedAt: true },
        });
    },
    listDonationsByUserId(userId, db = prisma) {
        return db.donation.findMany({
            where: { donorUserId: userId },
            orderBy: { donatedAt: "desc" },
        });
    },
};
//# sourceMappingURL=donor.repository.js.map