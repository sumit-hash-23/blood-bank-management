import type { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { AppointmentStatus, DonationStatus } from "@prisma/client";

type Db = Prisma.TransactionClient | Prisma.DefaultPrismaClient;

export const donorRepository = {
    getProfileByUserId(userId: string, db: Db = prisma) {
        return db.donorProfile.findUnique({ where: { userId } });
    },

    updateProfileByUserId(
        userId: string,
        data: Prisma.DonorProfileUpdateInput,
        db: Db = prisma
    ) {
        return db.donorProfile.update({ where: { userId }, data });
    },

    findOverlappingScheduledAppointment(
        userId: string,
        windowStart: Date,
        windowEnd: Date,
        db: Db = prisma
    ) {
        return db.appointment.findFirst({
            where: {
                donorUserId: userId,
                status: AppointmentStatus.SCHEDULED,
                appointmentDateTime: { gte: windowStart, lte: windowEnd },
            },
        });
    },

    createAppointment(
        data: Prisma.AppointmentCreateInput,
        db: Db = prisma
    ) {
        return db.appointment.create({ data });
    },

    listAppointmentsByUserId(userId: string, db: Db = prisma) {
        return db.appointment.findMany({
            where: { donorUserId: userId },
            orderBy: { appointmentDateTime: "desc" },
        });
    },

    findLastSuccessfulDonationDate(userId: string, db: Db = prisma) {
        return db.donation.findFirst({
            where: { donorUserId: userId, status: DonationStatus.SUCCESS },
            orderBy: { donatedAt: "desc" },
            select: { donatedAt: true },
        });
    },

    listDonationsByUserId(userId: string, db: Db = prisma) {
        return db.donation.findMany({
            where: { donorUserId: userId },
            orderBy: { donatedAt: "desc" },
        });
    },
};
