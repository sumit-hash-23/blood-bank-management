import { RequestStatus } from "@prisma/client";
import { ApiError } from "../utils/apiError.js";
import { hospitalRepository } from "../repositories/hospital.repository.js";

export const hospitalService = {
  async getMe(userId: string) {
    const profile = await hospitalRepository.getProfileByUserId(userId);
    if (!profile) throw new ApiError(404, "Hospital profile not found");
    return profile;
  },

  async updateMe(userId: string, data: Record<string, any>) {
    const existing = await hospitalRepository.getProfileByUserId(userId);
    if (!existing) throw new ApiError(404, "Hospital profile not found");

    return hospitalRepository.updateProfileByUserId(userId, {
      ...data,
      updatedBy: { connect: { id: userId } },
    } as any);
  },

  async createRequest(userId: string, input: { bloodGroup: any; unitsRequested: number }) {
    if (input.unitsRequested <= 0) throw new ApiError(400, "unitsRequested must be positive");

    return hospitalRepository.createBloodRequest({
      hospitalUserId: userId,
      bloodGroup: input.bloodGroup,
      unitsRequested: input.unitsRequested,
      status: RequestStatus.PENDING,
    } as any);
  },

  async listRequests(userId: string) {
    return hospitalRepository.listBloodRequestsByHospitalUserId(userId);
  },

  async cancelRequest(userId: string, requestId: string) {
    const reqRow = await hospitalRepository.getBloodRequestById(requestId);
    if (!reqRow || reqRow.hospitalUserId !== userId) throw new ApiError(404, "Request not found");
    if (reqRow.status !== RequestStatus.PENDING) {
      throw new ApiError(400, "Only pending requests can be cancelled");
    }

    return hospitalRepository.updateBloodRequestStatus(requestId, RequestStatus.CANCELLED);
  },
};
