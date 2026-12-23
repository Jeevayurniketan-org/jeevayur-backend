export class BaseController {
    sendOk(res, data, status = 200) {
        res.status(status).json(data);
    }
    sendCreated(res, data) {
        this.sendOk(res, data, 201);
    }
    sendNoContent(res) {
        res.status(204).send();
    }
}
