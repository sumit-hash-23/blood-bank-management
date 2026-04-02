import { adminService } from "../services/admin.service.js";
export const adminController = {
    async getStock(_req, res) {
        const stock = await adminService.getStock();
        return res.status(200).json(stock);
    },
    async listMovements(_req, res) {
        const items = await adminService.listStockMovements();
        return res.status(200).json(items);
    },
    async listRequests(req, res) {
        const status = req.query.status;
        const items = await adminService.listRequests(status);
        return res.status(200).json(items);
    },
    async approveRequest(req, res) {
        const updated = await adminService.approveRequest(req.user.id, req.params.id);
        return res.status(200).json(updated);
    },
    async rejectRequest(req, res) {
        const updated = await adminService.rejectRequest(req.user.id, req.params.id);
        return res.status(200).json(updated);
    },
    async listAppointments(req, res) {
        const status = req.query.status;
        const items = await adminService.listAppointments(status);
        return res.status(200).json(items);
    },
    async completeAppointment(req, res) {
        const result = await adminService.completeAppointment(req.user.id, req.params.id, req.body.units ?? 1);
        return res.status(200).json(result);
    },
};
//# sourceMappingURL=admin.controller.js.map