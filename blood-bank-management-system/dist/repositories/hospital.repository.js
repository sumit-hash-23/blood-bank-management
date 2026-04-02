import { prisma } from "../config/prisma.js";
export const hospitalRepository = {
    getProfileByUserId(userId, db = prisma) {
        return db.hospitalProfile.findUnique({ where: { userId } });
    },
    updateProfileByUserId(userId, data, db = prisma) {
        return db.hospitalProfile.update({ where: { userId }, data });
    },
    createBloodRequest(data, db = prisma) {
        return db.bloodRequest.create({ data });
    },
    listBloodRequestsByHospitalUserId(hospitalUserId, db = prisma) {
        return db.bloodRequest.findMany({
            where: { hospitalUserId },
            orderBy: { createdAt: "desc" },
        });
    },
    getBloodRequestById(requestId, db = prisma) {
        return db.bloodRequest.findUnique({ where: { id: requestId } });
    },
    updateBloodRequestStatus(requestId, status, db = prisma) {
        return db.bloodRequest.update({
            where: { id: requestId },
            data: { status },
        });
    },
};
//# sourceMappingURL=hospital.repository.js.map