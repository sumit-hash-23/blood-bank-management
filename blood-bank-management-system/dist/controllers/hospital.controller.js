import { hospitalService } from "../services/hospital.service.js";
export const hospitalController = {
    async getMe(req, res) {
        const me = await hospitalService.getMe(req.user.id);
        return res.status(200).json(me);
    },
    async updateMe(req, res) {
        const updated = await hospitalService.updateMe(req.user.id, req.body);
        return res.status(200).json(updated);
    },
    async createRequest(req, res) {
        const created = await hospitalService.createRequest(req.user.id, req.body);
        return res.status(201).json(created);
    },
    async listRequests(req, res) {
        const items = await hospitalService.listRequests(req.user.id);
        return res.status(200).json(items);
    },
    async cancelRequest(req, res) {
        const updated = await hospitalService.cancelRequest(req.user.id, req.params.id);
        return res.status(200).json(updated);
    }
};
//# sourceMappingURL=hospital.controller.js.map