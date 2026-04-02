import type { Request, Response } from "express";
import { adminService } from "../services/admin.service.js";

type IdParams = { id: string };

export const adminController = {
    async getStock(_req: Request, res: Response) {
        const stock = await adminService.getStock();
        return res.status(200).json(stock);
    },

    async listMovements(_req: Request, res: Response) {
        const items = await adminService.listStockMovements();
        return res.status(200).json(items);
    },

    async listRequests(req: Request, res: Response) {
        const status = req.query.status as any | undefined;
        const items = await adminService.listRequests(status);
        return res.status(200).json(items);
    },

    async approveRequest(req: Request<IdParams>, res: Response) {
        const updated = await adminService.approveRequest(req.user!.id, req.params.id);
        return res.status(200).json(updated);
    },

    async rejectRequest(req: Request<IdParams>, res: Response) {
        const updated = await adminService.rejectRequest(req.user!.id, req.params.id);
        return res.status(200).json(updated);
    },

    async listAppointments(req: Request, res: Response) {
        const status = req.query.status as any | undefined;
        const items = await adminService.listAppointments(status);
        return res.status(200).json(items);
    },

    async completeAppointment(req: Request<IdParams>, res: Response) {
        const result = await adminService.completeAppointment(
            req.user!.id,
            req.params.id,
            req.body.units ?? 1
        );

        return res.status(200).json(result);
    },
};
