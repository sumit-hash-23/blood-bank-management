import {
    AppointmentStatus,
    DonationStatus,
    RequestStatus,
    StockMovementReason,
} from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/apiError.js";
import { adminRepository } from "../repositories/admin.repository.js";

export const adminService = {
    async getStock() {
        return adminRepository.getStock();
    },

    async listStockMovements() {
        return adminRepository.listStockMovements();
    },

    async listRequests(status?: RequestStatus) {
        return adminRepository.listRequests(status);
    },

    async approveRequest(adminUserId: string, requestId: string) {
        return prisma.$transaction(async (tx) => {
            const reqRow = await adminRepository.getRequestById(requestId, tx);
            if (!reqRow) throw new ApiError(404, "Request not found");
            if (reqRow.status !== RequestStatus.PENDING) throw new ApiError(400, "Request is not pending");

            const stock = await adminRepository.getBloodStock(reqRow.bloodGroup, tx);
            const available = stock?.availableUnits ?? 0;
            if (available < reqRow.unitsRequested) throw new ApiError(400, "Insufficient stock");

            await adminRepository.upsertBloodStock(
                reqRow.bloodGroup,
                0,
                available - reqRow.unitsRequested,
                tx
            );

            await adminRepository.createStockMovement(
                {
                    bloodGroup: reqRow.bloodGroup,
                    unitsDelta: -reqRow.unitsRequested,
                    reason: StockMovementReason.REQUEST_APPROVAL,
                    refType: "BLOOD_REQUEST",
                    refId: reqRow.id,
                    performedBy: { connect: { id: adminUserId } },
                } as any,
                tx
            );

            return adminRepository.updateRequestDecision(
                reqRow.id,
                { status: RequestStatus.APPROVED, decidedAt: new Date(), decidedById: adminUserId },
                tx
            );
        });
    },

    async rejectRequest(adminUserId: string, requestId: string) {
        const reqRow = await adminRepository.getRequestById(requestId);
        if (!reqRow) throw new ApiError(404, "Request not found");
        if (reqRow.status !== RequestStatus.PENDING) throw new ApiError(400, "Request is not pending");

        return adminRepository.updateRequestDecision(reqRow.id, {
            status: RequestStatus.REJECTED,
            decidedAt: new Date(),
            decidedById: adminUserId,
        });
    },

    async listAppointments(status?: AppointmentStatus) {
        return adminRepository.listAppointments(status);
    },

    async completeAppointment(adminUserId: string, appointmentId: string, units: number) {
        if (units <= 0) throw new ApiError(400, "units must be positive");

        return prisma.$transaction(async (tx) => {
            const appt = await adminRepository.getAppointmentWithDonation(appointmentId, tx);
            if (!appt) throw new ApiError(404, "Appointment not found");
            if (appt.status !== AppointmentStatus.SCHEDULED) throw new ApiError(400, "Appointment not schedulable");
            if (appt.donation) throw new ApiError(400, "Appointment already completed");

            const donorProfile = await adminRepository.getDonorProfileByUserId(appt.donorUserId, tx);
            if (!donorProfile) throw new ApiError(400, "Donor profile missing");

            await adminRepository.updateAppointmentStatus(appt.id, AppointmentStatus.COMPLETED, adminUserId, tx);

            const donation = await adminRepository.createDonation(
                {
                    donor: { connect: { id: appt.donorUserId } },
                    appointment: { connect: { id: appt.id } },
                    bloodGroup: donorProfile.bloodGroup,
                    units,
                    donatedAt: new Date(),
                    status: DonationStatus.SUCCESS,
                    createdBy: { connect: { id: adminUserId } },
                    updatedBy: { connect: { id: adminUserId } },
                } as any,
                tx
            );

            const stock = await adminRepository.getBloodStock(donorProfile.bloodGroup, tx);
            const available = stock?.availableUnits ?? 0;

            await adminRepository.upsertBloodStock(
                donorProfile.bloodGroup,
                units,
                available + units,
                tx
            );

            await adminRepository.createStockMovement(
                {
                    bloodGroup: donorProfile.bloodGroup,
                    unitsDelta: units,
                    reason: StockMovementReason.DONATION,
                    refType: "DONATION",
                    refId: donation.id,
                    performedById: adminUserId,
                } as any,
                tx
            );

            return { appointmentId: appt.id, donationId: donation.id };
        });
    },
};
