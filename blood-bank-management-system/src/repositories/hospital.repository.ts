import type { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { RequestStatus } from "@prisma/client";

type Db = Prisma.TransactionClient | Prisma.DefaultPrismaClient;

export const hospitalRepository = {
    getProfileByUserId(userId: string, db: Db = prisma) {
        return db.hospitalProfile.findUnique({ where: { userId } });
    },

    updateProfileByUserId(
        userId: string,
        data: Prisma.HospitalProfileUpdateArgs["data"],
        db: Db = prisma
    ) {
        return db.hospitalProfile.update({ where: { userId }, data });
    },

    createBloodRequest(
        data: Prisma.BloodRequestCreateArgs["data"],
        db: Db = prisma
    ) {
        return db.bloodRequest.create({ data });
    },

    listBloodRequestsByHospitalUserId(hospitalUserId: string, db: Db = prisma) {
        return db.bloodRequest.findMany({
            where: { hospitalUserId },
            orderBy: { createdAt: "desc" },
        });
    },

    getBloodRequestById(requestId: string, db: Db = prisma) {
        return db.bloodRequest.findUnique({ where: { id: requestId } });
    },

    updateBloodRequestStatus(requestId: string, status: RequestStatus, db: Db = prisma) {
        return db.bloodRequest.update({
            where: { id: requestId },
            data: { status },
        });
    },
};
