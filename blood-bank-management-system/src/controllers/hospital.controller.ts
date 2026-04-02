import type { Request, Response } from "express";
import { hospitalService } from "../services/hospital.service.js";

type CancelParams = { id: string };

export const hospitalController = {
    async getMe(req: Request, res: Response) {
        const me = await hospitalService.getMe(req.user!.id);
        return res.status(200).json(me);
    },

    async updateMe(req: Request, res: Response) {
        const updated = await hospitalService.updateMe(req.user!.id, req.body);
        return res.status(200).json(updated);
    },

    async createRequest(req: Request, res: Response) {
        const created = await hospitalService.createRequest(req.user!.id, req.body);
        return res.status(201).json(created);
    },

    async listRequests(req: Request, res: Response) {
        const items = await hospitalService.listRequests(req.user!.id);
        return res.status(200).json(items);
    },

    async cancelRequest(req: Request<CancelParams>, res: Response) {
        const updated = await hospitalService.cancelRequest(req.user!.id, req.params.id);
        return res.status(200).json(updated);
    }
};
