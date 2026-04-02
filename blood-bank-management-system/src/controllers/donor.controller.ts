import type { Request, Response } from "express";
import { donorService } from "../services/donor.service.js";

export const donorController = {
  async getMe(req: Request, res: Response) {
    const me = await donorService.getMe(req.user!.id);
    return res.status(200).json(me);
  },

  async updateMe(req: Request, res: Response) {
    const updated = await donorService.updateMe(req.user!.id, req.body);
    return res.status(200).json(updated);
  },

  async createAppointment(req: Request, res: Response) {
    const appt = await donorService.createAppointment(req.user!.id, req.body.appointmentDateTime);
    return res.status(201).json(appt);
  },

  async listAppointments(req: Request, res: Response) {
    const items = await donorService.listAppointments(req.user!.id);
    return res.status(200).json(items);
  },

  async listDonations(req: Request, res: Response) {
    const items = await donorService.listDonations(req.user!.id);
    return res.status(200).json(items);
  },
};
