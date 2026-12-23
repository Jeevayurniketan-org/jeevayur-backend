import { BaseRoute } from '../../shared/routes/base.route.js';
export class HealthRoutes extends BaseRoute {
    controller;
    constructor(controller) {
        super('/health');
        this.controller = controller;
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get('/', this.controller.check);
    }
}
