import type { Prisma, AppointmentStatus, RequestStatus } from "@prisma/client";
import { prisma } from "../config/prisma.js";

type Db = Prisma.TransactionClient | Prisma.DefaultPrismaClient;

export const adminRepository = {
  getStock(db: Db = prisma) {
    return db.bloodStock.findMany({ orderBy: { bloodGroup: "asc" } });
  },

  listStockMovements(db: Db = prisma) {
    return db.stockMovement.findMany({ orderBy: { performedAt: "desc" }, take: 500 });
  },

  listRequests(status?: RequestStatus, db: Db = prisma) {
    return db.bloodRequest.findMany({
      where: status ? { status } : {},
      orderBy: { createdAt: "desc" },
    });
  },

  getRequestById(requestId: string, db: Db = prisma) {
    return db.bloodRequest.findUnique({ where: { id: requestId } });
  },

  updateRequestDecision(
    requestId: string,
    data: { status: RequestStatus; decidedAt: Date; decidedById: string },
    db: Db = prisma
  ) {
    return db.bloodRequest.update({
      where: { id: requestId },
      data,
    });
  },

  getBloodStock(bloodGroup: any, db: Db = prisma) {
    return db.bloodStock.findUnique({ where: { bloodGroup } });
  },

  upsertBloodStock(bloodGroup: any, createUnits: number, updateUnits: number, db: Db = prisma) {
    return db.bloodStock.upsert({
      where: { bloodGroup },
      create: { bloodGroup, availableUnits: createUnits },
      update: { availableUnits: updateUnits },
    });
  },

  createStockMovement(
    data: Prisma.StockMovementCreateInput,
    db: Db = prisma
  ) {
    return db.stockMovement.create({ data });
  },

  listAppointments(status?: AppointmentStatus, db: Db = prisma) {
    return db.appointment.findMany({
      where: status ? { status } : {},
      orderBy: { appointmentDateTime: "asc" },
    });
  },

  getAppointmentWithDonation(appointmentId: string, db: Db = prisma) {
    return db.appointment.findUnique({
      where: { id: appointmentId },
      include: { donation: { select: { id: true } } },
    });
  },

  updateAppointmentStatus(appointmentId: string, status: any, updatedById: string, db: Db = prisma) {
    return db.appointment.update({
      where: { id: appointmentId },
      data: { status, updatedById },
    });
  },

  getDonorProfileByUserId(userId: string, db: Db = prisma) {
    return db.donorProfile.findUnique({ where: { userId } });
  },

  createDonation(data: Prisma.DonationCreateInput, db: Db = prisma) {
    return db.donation.create({ data });
  },
};
