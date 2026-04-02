import { AppointmentStatus } from "@prisma/client";
import { ApiError } from "../utils/apiError.js";
import { donorRepository } from "../repositories/donor.repository.js";
const cooldownDays = Number(process.env.DONATION_COOLDOWN_DAYS ?? "90");
const slotMinutes = Number(process.env.APPOINTMENT_SLOT_MINUTES ?? "60");
export const donorService = {
    async getMe(userId) {
        const profile = await donorRepository.getProfileByUserId(userId);
        if (!profile)
            throw new ApiError(404, "Donor profile not found");
        return profile;
    },
    async updateMe(userId, data) {
        const existing = await donorRepository.getProfileByUserId(userId);
        if (!existing)
            throw new ApiError(404, "Donor profile not found");
        return donorRepository.updateProfileByUserId(userId, {
            ...(data.name !== undefined ? { name: data.name } : {}),
            ...(data.phone !== undefined ? { phone: data.phone } : {}),
            ...(data.bloodGroup !== undefined ? { bloodGroup: data.bloodGroup } : {}),
            ...(data.dob !== undefined ? { dob: new Date(data.dob) } : {}),
            updatedBy: { connect: { id: userId } },
        });
    },
    async createAppointment(userId, appointmentDateTimeISO) {
        const appointmentDateTime = new Date(appointmentDateTimeISO);
        if (Number.isNaN(appointmentDateTime.getTime())) {
            throw new ApiError(400, "Invalid appointmentDateTime");
        }
        // Rule: no overlapping appointments (within slot window)
        const windowStart = new Date(appointmentDateTime.getTime() - slotMinutes * 60_000);
        const windowEnd = new Date(appointmentDateTime.getTime() + slotMinutes * 60_000);
        const overlap = await donorRepository.findOverlappingScheduledAppointment(userId, windowStart, windowEnd);
        if (overlap)
            throw new ApiError(400, "Overlapping appointment exists");
        const lastSuccess = await donorRepository.findLastSuccessfulDonationDate(userId);
        if (lastSuccess) {
            const earliest = new Date(lastSuccess.donatedAt.getTime() + cooldownDays * 24 * 60 * 60_000);
            if (appointmentDateTime < earliest) {
                throw new ApiError(400, `Donation cooldown active (${cooldownDays} days)`);
            }
        }
        return donorRepository.createAppointment({
            donorUserId: userId,
            appointmentDateTime,
            status: AppointmentStatus.SCHEDULED, // include if your schema default differs
            createdById: userId,
            updatedById: userId,
        });
    },
    async listAppointments(userId) {
        return donorRepository.listAppointmentsByUserId(userId);
    },
    async listDonations(userId) {
        return donorRepository.listDonationsByUserId(userId);
    },
};
//# sourceMappingURL=donor.service.js.map